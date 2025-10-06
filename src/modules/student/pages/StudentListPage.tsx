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

import { Icon } from "@iconify-icon/react/dist/iconify.mjs";
import { ColumnDef } from "@tanstack/react-table";
import { useCallback, useMemo, useRef } from "react";
import { toast } from "sonner";
import { useDeleteStudent, useGetAllStudent } from "../hooks";
import { TStudentModel } from "../schema";

export default function StudentListPage() {
  const {
    payload,
    onNextPage,
    onPageChange,
    onPageSizeChange,
    onPreviousPage,
    search,
    onSearchChange,
  } = usePaginationPayload();

  const { data, isPending } = useGetAllStudent(payload);
  const { mutate: deleteMedia } = useDeleteStudent();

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

  const columnDef: ColumnDef<TStudentModel["Doc"]>[] = useMemo(
    () =>
      [
        {
          header: "Name",
          accessorKey: "name",
          cell: ({ row }) => <div>{row?.original?.user?.name}</div>,
        },
        {
          header: "Email",
          accessorKey: "email",
          cell: ({ row }) => <div>{row?.original?.user?.email}</div>,
        },
        {
          header: "Phone",
          accessorKey: "phone",
          cell: ({ row }) => <div>{row?.original?.user?.phone}</div>,
        },
        {
          header: "AccountType",
          accessorKey: "accountType",
          cell: ({ row }) => <div>{row?.original?.accountType}</div>,
        },
        {
          header: "Batch",
          accessorKey: "batch",
          cell: ({ row }) => <div>{row?.original?.batch?.name}</div>,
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
                  <DropdownMenuItem>
                    <Icon icon={"lucide:edit"} />
                    Edit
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
      ] as ColumnDef<TStudentModel["Doc"]>[],
    [onDeleteClick]
  );

  return (
    <div className="space-y-4">
      <PageHeader
        title="Student"
        buttons={[
          {
            id: "add-Student",
            label: "Add Student",
            href: Routes.dashboard.student.create,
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
        title="Delete Student?"
        contentSlot={"Are you sure you want to delete this media"}
        ref={confirmModalRef}
      />
    </div>
    // <DataTable data={data} />
  );
}
