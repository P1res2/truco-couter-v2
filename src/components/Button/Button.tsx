import type { MouseEventHandler } from "react";
import "./Button.css";

type Props = {
  className: string;
  content: string;
  onClick: MouseEventHandler<HTMLButtonElement>;
};

export const Button = ({ className, onClick, content }: Props) => {
  return (
    <button className={"button " + className} onClick={onClick}>
      {content}
    </button>
  );
};
