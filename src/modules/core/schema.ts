export type TCommonModel = {
  PaginatedMetaResponse: {
    hasNextPage: boolean;
    hasPrevPage: boolean;
    limit: number;
    nextPage: number | null;
    page: number;
    pagingCounter: number;
    prevPage: number | null;
    totalDocs: number;
    totalPages: number;
  };

  PaginationPayload: {
    limit: number;
    page: number;
    search?: string;
  };

  BaseApiResponse: {
    message: string;
  };
};
