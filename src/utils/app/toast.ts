import toast from "react-hot-toast";

export function openLoadingToast(setLoading: Function) {
  setLoading(true);
  toast.dismiss();
  toast.loading("Espere...");
}

export function closeLoadingToast(setLoading: Function) {
  setLoading(false);
  toast.dismiss();
}
