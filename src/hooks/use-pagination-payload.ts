import { TCommonModel } from "@/modules/core/schema";
import { debounce } from "lodash";
import { useEffect, useMemo, useState } from "react";

export const usePaginationPayload = () => {
  const [payload, setPayload] = useState<TCommonModel["PaginationPayload"]>({
    page: 1,
    limit: 10,
  });

  const [search, setSearch] = useState("");

  const onPageChange = (page: number) => {
    setPayload({
      ...payload,
      page,
    });
  };

  const onPageSizeChange = (limit: number) => {
    setPayload({
      ...payload,
      limit,
    });
  };

  const onPreviousPage = () => {
    setPayload({
      ...payload,
      page: payload.page - 1,
    });
  };

  const onNextPage = () => {
    setPayload({
      ...payload,
      page: payload.page + 1,
    });
  };

  const onSearchChange = (value: string) => {
    setSearch(value);
    onSearchChangeDebounced(value);
  };

  const onSearchChangeDebounced = useMemo(
    () =>
      debounce((value: string) => {
        setPayload((prev) => {
          return {
            ...prev,
            page: 1,
            search: value,
          };
        });
      }, 500),
    []
  );

  useEffect(() => {
    return () => {
      onSearchChangeDebounced.cancel();
    };
  }, [onSearchChangeDebounced]);

  return {
    payload,
    onPageSizeChange,
    onPreviousPage,
    onNextPage,
    onPageChange,
    onSearchChange,
    search,
  };
};
