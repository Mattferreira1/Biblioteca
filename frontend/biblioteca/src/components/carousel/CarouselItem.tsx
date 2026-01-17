import type { ComponentProps } from "react";

type Props = ComponentProps<"div">;

const CarouselItem = (props: Props) => {
  return <div {...props} />;
};

export default CarouselItem;
