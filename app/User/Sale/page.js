import pool from "@/lib/db";
import Salepage from "./Salepage/page";

export default async function Page() {
    const [rows] = await pool.query("SELECT * FROM PRODUCT;");

    return (
        <div>
            <Salepage products={rows} />
        </div>
    );
}