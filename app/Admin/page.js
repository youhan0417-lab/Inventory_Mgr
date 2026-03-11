import Link from "next/link";

export default function Admin() {

  return (
    <div className="menu">
      <Link href="/Admin/ProductMgr">제품관리</Link>
      <Link href="/Admin/UserMgr">사용자관리</Link>
      <Link href="/Admin/EventMgr">이벤트관리</Link>
      <Link href="/Admin/SalesMgr">매출통계</Link>
    </div>
  );
}
