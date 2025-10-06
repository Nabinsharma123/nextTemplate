"use client";

import ConfirmModal, { ConfirmActionsType } from "@/components/ConfirmDialog";
import PageHeader from "@/components/page-header";
import { TanstackDataTable } from "@/components/tanstack-table/tanstack-table";
import TanstackTableHeader from "@/components/tanstack-table/tanstack-table-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { usePaginationPayload } from "@/hooks/use-pagination-payload";
import { Routes } from "@/lib/routes";

import { Checkbox } from "@/components/ui/checkbox";
import { Icon } from "@iconify-icon/react/dist/iconify.mjs";
import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { useCallback, useMemo, useRef } from "react";
import { toast } from "sonner";
import { useDeleteBatch, useGetAllBatch } from "../hooks";
import { TBatchModel } from "../schema";

type ComponentProps = {
  type?: "listView" | "selector";
  onSelect?: (row: TBatchModel["Doc"]) => void;
  selectedIds?: string[];
};

export default function BatchListPage({
  type = "listView",
  onSelect,
  selectedIds,
}: ComponentProps) {
  const {
    payload,
    onNextPage,
    onPageChange,
    onPageSizeChange,
    onPreviousPage,
    search,
    onSearchChange,
  } = usePaginationPayload();

  const { data, isPending } = useGetAllBatch(payload);
  const { mutate: deleteMedia } = useDeleteBatch();

  const confirmModalRef = useRef<ConfirmActionsType | null>(null);

  const mediaList = data?.data?.docs ?? [];
  const metaData = data?.data?.meta;

  const nexPageEnable = !!metaData?.nextPage,
    previousPageEnable = !!metaData?.prevPage,
    totalPage = metaData?.totalPages ?? 0;

  const onDeleteClick = useCallback(
    (id: string) => {
      confirmModalRef.current?.open({
        accept: () => {
          confirmModalRef?.current?.setIsLoading(true);
          deleteMedia(id, {
            onSettled: () => {
              confirmModalRef?.current?.setIsLoading(false);
            },
            onSuccess: () => {
              toast.success("Media deleted successfully");
              confirmModalRef?.current?.close();
            },
          });
          return;
        },
        reject: () => {
          confirmModalRef?.current?.close();
        },
      });
    },
    [deleteMedia]
  );

  const columnDef: ColumnDef<TBatchModel["Doc"]>[] = useMemo(
    () =>
      [
        ...(type === "selector"
          ? ([
              {
                header: "Select",
                accessorKey: "select",

                cell: ({ row }) => {
                  return (
                    <div>
                      <Checkbox
                        onCheckedChange={() => onSelect?.(row?.original)}
                        checked={selectedIds?.includes(row?.original?.id)}
                      />
                    </div>
                  );
                },
              },
            ] as ColumnDef<TBatchModel["Doc"]>[])
          : []),

        {
          header: "Name",
          accessorKey: "name",
          cell: ({ row }) => <div>{row?.original?.name}</div>,
        },

        ...(type === "listView"
          ? ([
              {
                header: "Action",
                accessorKey: "action",
                cell: ({ row }) => {
                  return (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline">
                          <Icon icon={"lucide:ellipsis-vertical"} />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent align="start">
                        <Link
                          href={Routes.dashboard.batch.edit(row?.original?.id)}
                        >
                          <DropdownMenuItem>
                            <Icon icon={"lucide:edit"} />
                            Edit
                          </DropdownMenuItem>
                        </Link>

                        <DropdownMenuItem
                          onClick={() => onDeleteClick(row?.original?.id)}
                        >
                          <Icon
                            icon={"lucide:trash"}
                            className="text-red-500"
                          />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  );
                },
              },
            ] as ColumnDef<TBatchModel["Doc"]>[])
          : []),
      ] as ColumnDef<TBatchModel["Doc"]>[],
    [onDeleteClick, selectedIds, type, onSelect]
  );

  return (
    <div className="space-y-4">
      {type === "listView" && (
        <PageHeader
          title="Batch"
          buttons={[
            {
              id: "add-Batch",
              label: "Add Batch",
              href: Routes.dashboard.batch.create,
              icon: "lucide:plus",
            },
          ]}
        />
      )}
      <Card>
        <CardHeader>
          <TanstackTableHeader
            search={search}
            onSearchChange={onSearchChange}
          />
        </CardHeader>
        <Separator />
        <CardContent>
          <TanstackDataTable<TBatchModel["Doc"]>
            columns={columnDef}
            data={mediaList}
            isLoading={isPending}
            onPageChange={onPageChange}
            onPageSizeChange={onPageSizeChange}
            currentPage={payload.page}
            pageSize={payload.limit}
            totalPage={totalPage}
            onPreviousPage={onPreviousPage}
            onNextPage={onNextPage}
            nextPageEnable={nexPageEnable}
            previousPageEnable={previousPageEnable}
          />
        </CardContent>
      </Card>

      <ConfirmModal
        title="Delete Media ?"
        contentSlot={"Are you sure you want to delete this media"}
        ref={confirmModalRef}
      />
    </div>
    // <DataTable data={data} />
  );
}
