export interface GetRolesParams {
  queryString: string;
}

export interface RoleResponse {
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  name: string;
  slug: string;
  description: string;
  type: string;
  permissions: string[] | null;
  isActive: boolean;
}

export interface GetRolesResponse {
  data: {
    records: RoleResponse[];
    meta: {
      page: number;
      pages: number;
      limit: number;
      total: number;
    };
  };
  message: string;
  errors: any;
}

