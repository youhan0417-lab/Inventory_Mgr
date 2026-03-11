import { cookies } from "next/headers";

export async function createSesstion(USER_NUM, USER_CODE){
    const expireTime = new Date(Date.now()+24*60*60*1000); //24시간

    const cookie = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        expires: expireTime,
        sameSite: "lax",
        path: "/",
    };

    (await cookies()).set("userId", USER_NUM, cookie); //userId 라는 이름의 쿠키에 userId값 넣는다
    (await cookies()).set("userCode", USER_CODE, cookie);

}

export async function verifySession() { //세션인증
    const cookieStore = await cookies();
    
    const userId = cookieStore.get("userId")?.value;
    const userCode = cookieStore.get("userCode")?.value;

    if (!userId || !userCode) {
        return null;
    }

    return {
        userId: userId,
        userCode: userCode
    };
}