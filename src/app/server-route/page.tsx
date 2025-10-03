import ImageSlicer from "@/components/ImageSlicer";
import { ServerSideFunction } from "@/utils/server-utils";
export default function ServerRoutePage() {
  const result = ServerSideFunction();
  return (
    <div className="">
      <h4>Server Route Page = {result}</h4>

      <ImageSlicer />
    </div>
  );
}
