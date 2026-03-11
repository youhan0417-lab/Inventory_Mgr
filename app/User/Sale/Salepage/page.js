"use client"
import { useState } from "react";
import { insertSale } from "@/lib/sale_action";

// 함수 이름도 파일명과 맞춰주는 것이 관례입니다.
export default function Salepage({ products }) {
    const [cart, setCart] = useState([]);

    const addCart = (item) => {
        const isExisted = cart.find((cartItem) => cartItem.PRO_NUM === item.PRO_NUM);

        if (isExisted) {
            alert("이미 장바구니에 담긴 상품입니다.");
            return;
        }
        setCart([...cart, { ...item, count: 1 }]);
    };

    const pay = async () => {
        if (cart.length === 0) {
            alert("장바구니가 비어있습니다.");
            return;
        }

        if (confirm("정말로 결제하시겠습니까?")) {
            const result = await insertSale(cart);
            
            if (result?.error) {
                alert(result.error);
            } else {
                alert("결제가 완료되었습니다!");
                setCart([]); // 결제 성공 후 장바구니 비우기
            }
        }
    };

    return (
    <div className="page-wrapper">
        <div className="sale-layout">
            {/* 상품 목록 */}
            <div className="sale-products">
                <h3>상품 목록</h3>
                <table className="list-table">
                    <thead>
                        <tr>
                            <th>상품명</th>
                            <th>가격</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {products?.map((item) => (
                            <tr key={item.PRO_NUM}>
                                <td>{item.NAME}</td>
                                <td>{item.PRICE?.toLocaleString()}원</td>
                                <td><button className="add-btn" onClick={() => addCart(item)}>추가</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* 장바구니 */}
            <div className="sale-cart">
                <h3>장바구니</h3>
                {cart.length === 0 
                    ? <p className="empty-cart">장바구니가 비어있습니다.</p>
                    : (
                        <table className="list-table">
                            <thead>
                                <tr>
                                    <th>상품명</th>
                                    <th>가격</th>
                                    <th>수량</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cart.map((cartItem, index) => (
                                    <tr key={index}>
                                        <td>{cartItem.NAME}</td>
                                        <td>{cartItem.PRICE?.toLocaleString()}원</td>
                                        <td>
                                            <input type="number" defaultValue={1} min={1} className="count-input"
                                                onChange={(e) => {
                                                    const val = parseInt(e.target.value) || 1;
                                                    setCart(cart.map((c) =>
                                                        c.PRO_NUM === cartItem.PRO_NUM ? { ...c, count: val } : c
                                                    ));
                                                }}
                                            />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )
                }
                <div className="cart-footer">
                    <span>총 금액: {cart.reduce((sum, item) => sum + (item.PRICE * (item.count || 1)), 0).toLocaleString()}원</span>
                    <button className="pay-btn" onClick={pay}>결제하기</button>
                </div>
            </div>
        </div>
    </div>
);
}