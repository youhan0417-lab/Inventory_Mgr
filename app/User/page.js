import Link from "next/link";

export default function User() {

  return (
    <div className="menu">
      <Link href="/User/Incoming">입고</Link>
      <Link href="/User/Outcoming">출고</Link>
      <Link href="/User/Product">상품조회</Link>
      <Link href="/User/Sale">판매하기</Link>
      <Link href="/User/SaleList">판매기록</Link>
      
    </div>
  );
}
