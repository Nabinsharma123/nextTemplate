"use client";

import ConfirmModal, { ConfirmActionsType } from "@/components/ConfirmDialog";
import NextImageWithFallback from "@/components/NextImageWithFallback";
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
import { downloadFile, getFileExtension, mediaUrl } from "@/lib/utils";
import { ACCEPTED_IMAGE_EXTENSIONS } from "@/utils/zod";
import { Icon } from "@iconify-icon/react/dist/iconify.mjs";
import { ColumnDef } from "@tanstack/react-table";
import { useCallback, useMemo, useRef } from "react";
import { toast } from "sonner";
import { useDeleteMedia, useGetAllMedia } from "../hooks";
import { TMediaModel } from "../schema";

export default function MediaListPage() {
  const {
    payload,
    onNextPage,
    onPageChange,
    onPageSizeChange,
    onPreviousPage,
    search,
    onSearchChange,
  } = usePaginationPayload();

  const { data, isPending } = useGetAllMedia(payload);
  const { mutate: deleteMedia } = useDeleteMedia();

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

  const columnDef: ColumnDef<TMediaModel["Doc"]>[] = useMemo(
    () => [
      {
        header: "File",
        accessorKey: "fileId",
        cell: ({ row }) => {
          const extension = getFileExtension(row?.original?.fileId);
          const isImage =
            extension &&
            ACCEPTED_IMAGE_EXTENSIONS.includes(extension.toLowerCase());
          return (
            <div className="flex justify-center">
              {isImage ? (
                <NextImageWithFallback
                  src={mediaUrl(row?.original?.fileId)}
                  alt=""
                  width={200}
                  height={200}
                />
              ) : (
                <div>
                  <Icon icon={"lucide:file"} className="text-8xl" />
                </div>
              )}
            </div>
          );
        },
      },
      {
        header: "Name",
        accessorKey: "name",
        cell: ({ row }) => <div>{row?.original?.name}</div>,
      },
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
                <DropdownMenuItem
                  onClick={() =>
                    downloadFile(
                      mediaUrl(row?.original?.fileId),
                      row?.original?.name
                    )
                  }
                >
                  <Icon icon={"lucide:download"} />
                  Download
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => onDeleteClick(row?.original?.id)}
                >
                  <Icon icon={"lucide:trash"} className="text-red-500" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          );
        },
      },
    ],
    [onDeleteClick]
  );

  return (
    <div className="space-y-4">
      <PageHeader
        title="Media"
        buttons={[
          {
            id: "add-media",
            label: "Add Media",
            href: Routes.dashboard.media.create,
            icon: "lucide:plus",
          },
        ]}
      />
      <Card>
        <CardHeader>
          <TanstackTableHeader
            search={search}
            onSearchChange={onSearchChange}
          />
        </CardHeader>
        <Separator />
        <CardContent>
          <TanstackDataTable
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
