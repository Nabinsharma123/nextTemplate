import { Icon } from "@iconify-icon/react/dist/iconify.mjs";
import Link from "next/link";
import { Button } from "./ui/button";

type TComponentProps = {
  title: string;
  backButton?: boolean;
  onBackClick?: () => void;
  backUrl?: string;

  buttons?: {
    id: string;
    label: string;
    href?: string;
    onClick?: (id: string) => void;
    icon?: string;
  }[];
};

const PageHeader = ({
  title,
  backButton,
  onBackClick,
  backUrl,
  buttons,
}: TComponentProps) => {
  return (
    <div className="flex justify-between">
      <div className=" flex gap-2 items-center">
        {backButton && (
          <>
            {backUrl ? (
              <Link href={backUrl}>
                <Button variant={"outline"} className="px-2">
                  <Icon icon={"lucide:arrow-left"} className="text-lg" />
                </Button>
              </Link>
            ) : (
              <Button
                onClick={onBackClick}
                variant={"outline"}
                className="px-2"
              >
                <Icon icon={"lucide:arrow-left"} className="text-lg" />
              </Button>
            )}
          </>
        )}
        <div className="text-xl font-semibold">{title}</div>
      </div>

      <div>
        {buttons?.map((button) =>
          button.href ? (
            <Link href={button.href} key={button.id}>
              <Button key={button.id}>
                {button?.icon && <Icon icon={button?.icon} />}
                {button.label}
              </Button>
            </Link>
          ) : (
            <Button
              key={button.id}
              onClick={() => button?.onClick?.(button.id)}
            >
              {button?.icon && <Icon icon={button?.icon} />}
              {button.label}
            </Button>
          )
        )}
      </div>
    </div>
  );
};

export default PageHeader;
