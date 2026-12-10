import { useState } from "react";
import { asset } from "../data/drivers";

// 사진 파일이 없으면 이니셜로 대체
export default function DriverImage({ driver }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <span>{driver.name.split(" ").map((w) => w[0]).join("")}</span>;
  }
  return <img src={asset(driver.image)} alt={driver.name} onError={() => setFailed(true)} />;
}
