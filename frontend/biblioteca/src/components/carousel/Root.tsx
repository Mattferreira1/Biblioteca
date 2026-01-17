import type { ComponentProps } from "react";

type divProps = ComponentProps<"div">;
const Root = (props: divProps) => {
  return <div {...props} />;
};

export default Root;
