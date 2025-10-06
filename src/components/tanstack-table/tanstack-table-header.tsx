import { SearchIcon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../ui/input-group";

type TComponentProps = {
  search?: string;
  onSearchChange?: (value: string) => void;
};

const TanstackTableHeader = ({ onSearchChange, search }: TComponentProps) => {
  return (
    <div className="flex justify-between">
      <div>
        <InputGroup>
          <InputGroupInput
            value={search}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Search..."
          />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
      </div>
    </div>
  );
};

export default TanstackTableHeader;
