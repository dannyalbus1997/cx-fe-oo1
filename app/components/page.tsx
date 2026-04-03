"use client";
import ButtonsPage from "./buttons/page";
import CardsPage from "./cards/page";
import {
  CommonDivider,
  CommonSearch,
  FilterButton,
  NavigationSlider,
} from "@root/components";
import { Box, Button, Card, Typography } from "@mui/material";
import { useState } from "react";
import {
  BoxLayout,
  ContainerGridLayout,
  CustomAccordion,
  CustomTooltip,
  ItemGridLayout,
  RolesPermissionAccordion,
  type PermissionItem,
  CustomDrawer,
  SplashScreen,
  ChildrenCard,
  CustomLabel,
  DropdownButton,
  DynamicImportLoaders,
  FileViewer,
  CustomSlider,
  DeleteTooltip,
} from "@root/components";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

export default function ComponentsPage() {
  const [permissionValues, setPermissionValues] = useState<
    Record<string, boolean>
  >({});

  // Drawer states
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  // Splash screen state
  const [showSplashScreen, setShowSplashScreen] = useState(false);
  const [sliderValue, setSliderValue] = useState(10);

  const handlePermissionChange = (values: Record<string, boolean>) => {
    setPermissionValues(values);
  };

  // Example permissions with nested structure (up to 5 levels)
  const statusPermissions: PermissionItem[] = [
    {
      label: "View",
      value: "view",
      children: [
        {
          label: "View Details",
          value: "view_details",
          children: [
            {
              label: "View Basic Info",
              value: "view_basic_info",
            },
            {
              label: "View Advanced Info",
              value: "view_advanced_info",
              children: [
                {
                  label: "View Reports",
                  value: "view_reports",
                },
                {
                  label: "View Analytics",
                  value: "view_analytics",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      label: "Edit",
      value: "edit",
      children: [
        {
          label: "Edit Basic",
          value: "edit_basic",
        },
        {
          label: "Edit Advanced",
          value: "edit_advanced",
        },
      ],
    },
    {
      label: "Delete",
      value: "delete",
    },
  ];

  const dropdownOptions1: any[] = [
    {
      id: "1",
      title: "dropdown option 1",
    },
    {
      id: "2",
      title: "dropdown option 2",
    },
    {
      id: "3",
      title: "dropdown option 3",
    },
  ];
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="textMd" sx={{ color: "text.secondary" }}>
        Common components are listed below.
      </Typography>

      <BoxLayout>
        <CustomTooltip title="This is a tooltip">
          <Typography variant="textMd">Hover me</Typography>
        </CustomTooltip>
        <DeleteTooltip
          title="This is a Delete tooltip"
          selectedRowsCount={0}
          onClearSelection={() => {}}
        />
      </BoxLayout>
      <BoxLayout
        customStyles={{
          mt: 2,
        }}
      >
        <ButtonsPage />
      </BoxLayout>
      <BoxLayout
        customStyles={{
          mt: 2,
        }}
      >
        <CardsPage />
      </BoxLayout>
      <ChildrenCard title={"Custom Labels with required and simple label..."}>
        <BoxLayout>
          <Typography variant="textMd" sx={{ color: "text.secondary" }}>
            Custom Labels with required and simple label...
          </Typography>
        </BoxLayout>
      </ChildrenCard>
      <BoxLayout>
        <Typography variant="textMd" sx={{ color: "text.secondary" }}>
          Custom Slider
        </Typography>
        <CustomSlider
          value={sliderValue}
          min={0}
          max={100}
          step={1}
          onChange={(
            event: React.ChangeEvent<HTMLInputElement>,
            newValue: number
          ) => {
            setSliderValue(newValue as number);
          }}
        />
      </BoxLayout>
      <BoxLayout>
        <CustomTooltip title="This is a tooltip">
          <Typography variant="textMd">tooltip</Typography>
        </CustomTooltip>
      </BoxLayout>
      <CommonSearch startAdornment={true} startIconPosition="start" />

      <BoxLayout>Divider Component</BoxLayout>
      <CommonDivider />

      <NavigationSlider
        slides={[
          {
            id: "slide-1",
            title: "Slide 1",
            component: (
              <ChildrenCard
                title="First Slide"
                actionBtn={true}
                actionBtnTitle="Click Me"
              >
                <Typography variant="body1">
                  This is the content of the first slide.
                </Typography>
              </ChildrenCard>
            ),
          },
          {
            id: "slide-2",
            title: "Slide 2",
            component: (
              <ChildrenCard
                title="Second Slide"
                actionBtn={true}
                actionBtnTitle="Action"
              >
                <Typography variant="body1">
                  This is the content of the second slide.
                </Typography>
              </ChildrenCard>
            ),
          },
          {
            id: "slide-3",
            title: "Slide 3",
            component: (
              <ChildrenCard
                title="third Slide"
                actionBtn={true}
                actionBtnTitle="Action"
              >
                <Typography variant="body1">
                  This is the content of the second slide.
                </Typography>
              </ChildrenCard>
            ),
          },
        ]}
        title="Navigation Slider"
      ></NavigationSlider>
      <CustomTooltip title="This is a tooltip">
        <Typography variant="textMd">tooltip</Typography>
      </CustomTooltip>
      <BoxLayout>hello</BoxLayout>

      <Typography
        variant="textMd"
        sx={{ color: "text.secondary", mt: 3, mb: 2 }}
      >
        Custom Accordions
      </Typography>
      <ContainerGridLayout spacing={2}>
        <ItemGridLayout sm={6}>
          <CustomAccordion
            title="Default Accordion"
            sxParentAccordion={{
              backgroundColor: "tertiary.50",
              padding: "5px",
            }}
            titleVariant="textMdMedium"
          >
            <>
              <Typography>This is a custom accordion</Typography>
              <Typography>This is a custom accordion</Typography>
              <Typography>This is a custom accordion</Typography>
              <Typography>This is a custom accordion</Typography>
            </>
          </CustomAccordion>
        </ItemGridLayout>
        <ItemGridLayout sm={6}>
          <CustomAccordion
            title="Custom Roles Accordion"
            sxParentAccordion={{
              backgroundColor: "gray.50",
              borderRadius: "10px",
            }}
          >
            <>
              <Typography>This is a custom accordion</Typography>
              <Typography>This is a custom accordion</Typography>
            </>
          </CustomAccordion>
        </ItemGridLayout>
      </ContainerGridLayout>

      <Typography
        variant="textMd"
        sx={{ color: "text.secondary", mt: 3, mb: 2 }}
      >
        Roles Permission Accordion
      </Typography>
      <ContainerGridLayout spacing={2}>
        <ItemGridLayout sm={6}>
          <RolesPermissionAccordion
            title="Advanced Permissions"
            sxParentAccordion={{
              backgroundColor: "gray.50",
              borderRadius: "10px",
            }}
            permissions={statusPermissions}
            values={permissionValues}
            onValuesChange={handlePermissionChange}
            checkboxItemsSpacing={2}
            maxDepth={5}
          />
        </ItemGridLayout>
      </ContainerGridLayout>

      <Box sx={{ mt: 3, p: 2, bgcolor: "grey.50", borderRadius: "8px" }}>
        <Typography variant="textMd" sx={{ mb: 1, fontWeight: "bold" }}>
          Current Permission Values:
        </Typography>
        <pre style={{ fontSize: "12px", margin: 0, overflow: "auto" }}>
          {JSON.stringify(permissionValues, null, 2)}
        </pre>
      </Box>

      <Typography
        variant="textMd"
        sx={{ color: "text.secondary", mt: 3, mb: 2 }}
      >
        Custom Drawer
      </Typography>
      <ContainerGridLayout spacing={2}>
        <ItemGridLayout sm={2}>
          <Button
            variant="contained"
            onClick={() => setIsDrawerOpen(true)}
            fullWidth
          >
            Default Drawer
          </Button>
        </ItemGridLayout>
      </ContainerGridLayout>

      {/* Default Drawer */}
      {isDrawerOpen && (
        <CustomDrawer
          title="Default Drawer"
          isDrawerOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          okText="Save"
          cancelText="Cancel"
          submitHandler={() => {
            setIsDrawerOpen(false);
          }}
          isCancel={true}
          footer={true}
          isOk={true}
          isFooterFeature={true}
          onFooterActionSubmit={() => {
            setIsDrawerOpen(false);
          }}
        >
          <Typography>content here</Typography>
        </CustomDrawer>
      )}

      <Card sx={{ p: 1 }}>
        <FilterButton />
      </Card>

      <Typography
        variant="textMd"
        sx={{ color: "text.secondary", mt: 3, mb: 2 }}
      >
        Splash Screen
      </Typography>
      <ContainerGridLayout spacing={2}>
        <ItemGridLayout sm={2}>
          <Button
            variant="contained"
            onClick={() => setShowSplashScreen(true)}
            fullWidth
          >
            Show Splash Screen
          </Button>
        </ItemGridLayout>
      </ContainerGridLayout>

      {/* Splash Screen Example */}
      {showSplashScreen && (
        <SplashScreen>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 600 }}>
              Loading...
            </Typography>
            <Box
              sx={{
                width: "50px",
                height: "50px",
                border: "4px solid",
                borderColor: "primary.main",
                borderTopColor: "transparent",
                borderRadius: "50%",
                animation: "spin 1s linear infinite",
                "@keyframes spin": {
                  "0%": { transform: "rotate(0deg)" },
                  "100%": { transform: "rotate(360deg)" },
                },
              }}
            />
            <Button
              variant="contained"
              onClick={() => setShowSplashScreen(false)}
              sx={{ mt: 2 }}
            >
              Close Splash Screen
            </Button>
          </Box>
        </SplashScreen>
      )}
      <ChildrenCard title={"Custom Labels with required and simple label..."}>
        <CustomLabel label="Email" required />
        <CustomLabel label="Name" />
        <CustomLabel label="password" required />
      </ChildrenCard>

      <Box sx={{ mt: 4 }}></Box>

      <DropdownButton
        dropdownOptions={dropdownOptions1}
        btnVariant="contained"
        color="primary"
        endIcon={<KeyboardArrowDownIcon />}
        dropdownName="Dropdown Button"
      />

      <Box sx={{ position: "relative" }} mb={5}>
        <DynamicImportLoaders name="Import loader" />
      </Box>

      <Box sx={{ position: "relative" }} my={5}>
        <FileViewer
          fileUrl={"https://www.africau.edu/images/default/sample.pdf"}
          fileType={"pdfFile"}
        />
      </Box>
    </Box>
  );
}
