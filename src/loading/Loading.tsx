import { RiLoaderLine } from "react-icons/ri";

export default function Loading() {
  return (
    <div className="fixed inset-0 bg-black/10 z-50 flex justify-center items-center">
    <RiLoaderLine className="font-bold text-9xl animate-spin" />
    </div>
  )
}
