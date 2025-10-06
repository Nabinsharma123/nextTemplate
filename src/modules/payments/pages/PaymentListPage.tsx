"use client";

import PageHeader from "@/components/page-header";
import { TanstackDataTable } from "@/components/tanstack-table/tanstack-table";
import { Card, CardContent } from "@/components/ui/card";
import { usePaginationPayload } from "@/hooks/use-pagination-payload";
import { Routes } from "@/lib/routes";
import { TPaymentModel } from "@/modules/payments/schema";
import { ColumnDef } from "@tanstack/react-table";
import { useMemo } from "react";
import { useGetAllPayments } from "../hooks";

const PaymentListPage = () => {
  const {
    payload,
    onNextPage,
    onPageChange,
    onPageSizeChange,
    onPreviousPage,
  } = usePaginationPayload();

  const { data, isPending } = useGetAllPayments(payload);

  const paymentList = data?.data?.docs ?? [];
  const metaData = data?.data?.meta;

  const nexPageEnable = !!metaData?.nextPage,
    previousPageEnable = !!metaData?.prevPage,
    totalPage = metaData?.totalPages ?? 0;

  const columnDef: ColumnDef<TPaymentModel["Doc"]>[] = useMemo(
    () => [
      {
        accessorKey: "amount",
        header: "Amount",
        cell: ({ row }) => <div>₹{row?.original?.amount}</div>,
      },
      {
        accessorKey: "student",
        header: "Student",
        cell: ({ row }) => <div>{row?.original?.student?.user?.name}</div>,
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <div className="capitalize rounded-full px-2 py-1 text-xs bg-muted inline-block">
            {row.original.status}
          </div>
        ),
      },
    ],
    []
  );

  return (
    <div className="space-y-4">
      <PageHeader
        title="Payments"
        buttons={[
          {
            id: "add-payment",
            label: "Add Payment",
            href: Routes.dashboard.payments.create,
            icon: "lucide:plus",
          },
        ]}
      />
      <Card>
        <CardContent>
          <TanstackDataTable
            columns={columnDef}
            data={paymentList}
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
    </div>
    // <DataTable data={data} />
  );
};

export default PaymentListPage;
