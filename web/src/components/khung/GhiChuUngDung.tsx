"use client";
/* Trình duyệt trong ứng dụng (Zalo, Messenger, Facebook, Instagram, LINE) thường không tải được ảnh và không in được
   (YEU_CAU_HAU_TRUONG.md B8): hiện hướng dẫn mở bằng trình duyệt thay vì để nút không phản hồi. */
import { useSyncExternalStore } from "react";
import { UNG_DUNG } from "@/chu/vi";

const khongNghe = () => () => {};
/** Đang mở trong trình duyệt nhúng của một ứng dụng nhắn tin, mạng xã hội. */
export const trongUngDung = () => /Zalo|FBAN|FBAV|FB_IAB|FBIOS|Messenger|Instagram|Line\//i.test(navigator.userAgent);
export const useTrongUngDung = () => useSyncExternalStore(khongNghe, trongUngDung, () => false);

export default function GhiChuUngDung() {
  const co = useTrongUngDung();
  return co ? <p className="ud-note" role="note">{UNG_DUNG.moTrinhDuyet}</p> : null;
}
