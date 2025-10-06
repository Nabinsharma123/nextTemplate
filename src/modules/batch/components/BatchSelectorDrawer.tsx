import {
  Item,
  ItemActions,
  ItemContent,
  ItemTitle,
} from "@/components/ui/item";

import CloseIcon from "@/components/close-icon";
import { buttonVariants } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useMemo } from "react";
import BatchListPage from "../pages/BatchListPage";
import { TBatchModel } from "../schema";

type TComponentProps = {
  value: { id: string; name: string }[];
  onSelect: (value: { id: string; name: string }[]) => void;
  singleSelect?: boolean;
};

const BatchSelectorDrawer = ({
  onSelect,
  value,
  singleSelect,
}: TComponentProps) => {
  const selectedIds = useMemo(() => value?.map((batch) => batch?.id), [value]);

  const onSelectClick = (row: TBatchModel["Doc"]) => {
    let newSelectedBatches;

    if (singleSelect) {
      newSelectedBatches = [{ id: row?.id, name: row?.name }];
    } else {
      newSelectedBatches = value;
      if (selectedIds.includes(row?.id)) {
        newSelectedBatches.splice(selectedIds.indexOf(row?.id), 1);
      } else {
        newSelectedBatches = [...value, { id: row?.id, name: row?.name }];
      }
    }

    onSelect(newSelectedBatches);
  };

  const onCancel = (index: number) => {
    if (singleSelect) {
      onSelect([]);
    } else {
      const newSelectedBatches = value;
      newSelectedBatches.splice(index, 1);
      onSelect(newSelectedBatches);
    }
  };

  return (
    <div className="space-y-2">
      {!!value?.length && (
        <div>
          {value.map(({ id, name }, index) => {
            return (
              <Item key={id} variant="outline">
                <ItemContent>
                  <ItemTitle>{name}</ItemTitle>
                </ItemContent>
                <ItemActions>
                  <CloseIcon onClick={() => onCancel(index)} />
                </ItemActions>
              </Item>
            );
          })}
        </div>
      )}
      <Drawer direction="right">
        <DrawerTrigger className={buttonVariants({ className: "w-fit" })}>
          Select
        </DrawerTrigger>
        <DrawerContent style={{ width: 600, maxWidth: "100%" }}>
          <DrawerHeader>
            <DrawerTitle>Batch Selector</DrawerTitle>
            <DrawerDescription>Click on a batch to select</DrawerDescription>
          </DrawerHeader>
          <div className="mx-4 overflow-auto">
            <BatchListPage
              type="selector"
              selectedIds={selectedIds}
              onSelect={onSelectClick}
            />
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
};

export default BatchSelectorDrawer;
