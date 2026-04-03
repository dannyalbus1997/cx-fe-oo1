#!/usr/bin/env node

/**
 * Script to rename files to kebab-case and update all imports
 * Usage: node scripts/rename-to-kebab-case.js <root-path>
 * Example: node scripts/rename-to-kebab-case.js sections/app/settings
 */

const fs = require('fs');
const path = require('path');

// Convert PascalCase or camelCase to kebab-case
function toKebabCase(str) {
  // Remove file extension
  const ext = path.extname(str);
  const nameWithoutExt = path.basename(str, ext);
  
  // Convert to kebab-case
  const kebabCase = nameWithoutExt
    .replace(/([a-z])([A-Z])/g, '$1-$2') // camelCase -> camel-case
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2') // ABc -> A-Bc
    .toLowerCase();
  
  return kebabCase + ext;
}

// Check if a filename needs to be renamed
function needsRename(filename) {
  const ext = path.extname(filename);
  const nameWithoutExt = path.basename(filename, ext);
  
  // Skip if already in kebab-case or has numbers/underscores that shouldn't be changed
  if (nameWithoutExt.includes('-') && !/[A-Z]/.test(nameWithoutExt)) {
    return false;
  }
  
  // Check if it has uppercase letters (PascalCase or camelCase)
  return /[A-Z]/.test(nameWithoutExt);
}

// Find all files that need renaming
function findFilesToRename(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      // Skip node_modules, .next, and other common directories
      if (!['node_modules', '.next', 'dist', 'build', '.git'].includes(file)) {
        findFilesToRename(filePath, fileList);
      }
    } else {
      // Only process .ts, .tsx, .js, .jsx files
      const ext = path.extname(file);
      if (['.ts', '.tsx', '.js', '.jsx'].includes(ext) && needsRename(file)) {
        fileList.push(filePath);
      }
    }
  });
  
  return fileList;
}

// Update imports in a file
function updateImports(filePath, oldName, newName) {
  let content = fs.readFileSync(filePath, 'utf8');
  let updated = false;
  const originalContent = content;
  
  // Escape special regex characters in oldName
  const escapedOldName = oldName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  
  // Pattern to match imports/exports with the old filename
  // Matches: './OldName', '../OldName', './OldName.tsx', './OldName.ts', etc.
  // Also handles cases where filename is at the end of path
  const importPattern = new RegExp(
    `(['"])([^'"]*[/\\\\])${escapedOldName}(\\.[^'"]*)?(['"])`,
    'g'
  );
  
  // Replace in import/export statements
  content = content.replace(importPattern, (match, quote1, pathPart, ext, quote2) => {
    updated = true;
    // Preserve extension if present, otherwise keep as is (TypeScript imports often don't have extensions)
    const extension = ext || '';
    return `${quote1}${pathPart}${newName}${extension}${quote2}`;
  });
  
  // Also handle require statements
  const requirePattern = new RegExp(
    `require\\((['"])([^'"]*[/\\\\])${escapedOldName}(\\.[^'"]*)?(['"])\\)`,
    'g'
  );
  content = content.replace(requirePattern, (match, quote1, pathPart, ext, quote2) => {
    updated = true;
    const extension = ext || '';
    return `require(${quote1}${pathPart}${newName}${extension}${quote2})`;
  });
  
  // Handle export * from patterns
  const exportStarPattern = new RegExp(
    `export\\s+\\*\\s+from\\s+(['"])([^'"]*[/\\\\])${escapedOldName}(\\.[^'"]*)?(['"])`,
    'g'
  );
  content = content.replace(exportStarPattern, (match, quote1, pathPart, ext, quote2) => {
    updated = true;
    const extension = ext || '';
    return `export * from ${quote1}${pathPart}${newName}${extension}${quote2}`;
  });
  
  // Handle dynamic imports
  const dynamicImportPattern = new RegExp(
    `import\\((['"])([^'"]*[/\\\\])${escapedOldName}(\\.[^'"]*)?(['"])\\)`,
    'g'
  );
  content = content.replace(dynamicImportPattern, (match, quote1, pathPart, ext, quote2) => {
    updated = true;
    const extension = ext || '';
    return `import(${quote1}${pathPart}${newName}${extension}${quote2})`;
  });
  
  if (updated && content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    return true;
  }
  
  return false;
}

// Main function
function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run') || args.includes('-d');
  const rootPath = args.find(arg => !arg.startsWith('--') && !arg.startsWith('-')) || process.cwd();
  
  if (!fs.existsSync(rootPath)) {
    console.error(`Error: Path "${rootPath}" does not exist`);
    process.exit(1);
  }
  
  if (dryRun) {
    console.log('🔍 DRY RUN MODE - No files will be renamed\n');
  }
  
  console.log(`Scanning for files to rename in: ${rootPath}`);
  
  // Find all files that need renaming
  const filesToRename = findFilesToRename(rootPath);
  
  if (filesToRename.length === 0) {
    console.log('No files found that need renaming.');
    return;
  }
  
  console.log(`Found ${filesToRename.length} files to rename:\n`);
  
  // Create a map of old names to new names
  const renameMap = new Map();
  const allFiles = [];
  
  // First pass: collect all files in the directory tree
  function collectAllFiles(dir) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      if (stat.isDirectory()) {
        if (!['node_modules', '.next', 'dist', 'build', '.git'].includes(file)) {
          collectAllFiles(filePath);
        }
      } else {
        const ext = path.extname(file);
        if (['.ts', '.tsx', '.js', '.jsx', '.json'].includes(ext)) {
          allFiles.push(filePath);
        }
      }
    });
  }
  
  collectAllFiles(rootPath);
  
  // Build rename map
  filesToRename.forEach(filePath => {
    const dir = path.dirname(filePath);
    const oldFileName = path.basename(filePath);
    const newFileName = toKebabCase(oldFileName);
    
    if (oldFileName !== newFileName) {
      const oldPath = filePath;
      const newPath = path.join(dir, newFileName);
      renameMap.set(oldPath, newPath);
      
      console.log(`  ${oldFileName} -> ${newFileName}`);
    }
  });
  
  if (dryRun) {
    console.log(`\n📋 Would rename ${renameMap.size} files:\n`);
    renameMap.forEach((newPath, oldPath) => {
      const oldFileName = path.basename(oldPath);
      const newFileName = path.basename(newPath);
      console.log(`  ${oldFileName} -> ${newFileName}`);
    });
    console.log('\n💡 Run without --dry-run to apply changes');
    return;
  }
  
  console.log(`\nRenaming ${renameMap.size} files...\n`);
  
  // Second pass: rename files and update imports
  let renamedCount = 0;
  let updatedFiles = new Set();
  
  renameMap.forEach((newPath, oldPath) => {
    const oldFileName = path.basename(oldPath);
    const newFileName = path.basename(newPath);
    const oldNameWithoutExt = path.basename(oldPath, path.extname(oldPath));
    const newNameWithoutExt = path.basename(newPath, path.extname(newPath));
    
    try {
      // Check if target file already exists
      if (fs.existsSync(newPath) && oldPath !== newPath) {
        console.error(`✗ Skipping ${oldFileName}: ${newFileName} already exists`);
        return;
      }
      
      // Rename the file
      fs.renameSync(oldPath, newPath);
      renamedCount++;
      console.log(`✓ Renamed: ${oldFileName} -> ${newFileName}`);
      
      // Update imports in all files
      allFiles.forEach(file => {
        // Skip the file we just renamed (use new path)
        if (file === oldPath) {
          // Update the file path in our list
          const index = allFiles.indexOf(file);
          if (index !== -1) {
            allFiles[index] = newPath;
          }
          return;
        }
        
        if (file === newPath) return;
        
        try {
          if (updateImports(file, oldNameWithoutExt, newNameWithoutExt)) {
            updatedFiles.add(file);
          }
        } catch (error) {
          console.error(`  Warning: Could not update imports in ${file}:`, error.message);
        }
      });
      
    } catch (error) {
      console.error(`✗ Error renaming ${oldFileName}:`, error.message);
    }
  });
  
  console.log(`\n✓ Renamed ${renamedCount} files`);
  console.log(`✓ Updated imports in ${updatedFiles.size} files`);
  
  if (updatedFiles.size > 0) {
    console.log('\nFiles with updated imports:');
    Array.from(updatedFiles).slice(0, 10).forEach(file => {
      console.log(`  - ${file}`);
    });
    if (updatedFiles.size > 10) {
      console.log(`  ... and ${updatedFiles.size - 10} more`);
    }
  }
  
  console.log('\nDone!');
}

// Run the script
if (require.main === module) {
  main();
}

module.exports = { toKebabCase, needsRename, findFilesToRename };

