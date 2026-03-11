"use client";

import { login } from "@/lib/action"
import { useActionState } from "react"

export default  function LoginForm(){
    const[state, formAction] = useActionState(login, {})    //state-return한 값, form action과 연결, login 서버에 실핼될 함수, 에러객체 담을 공간
    return(
        <div>
            <form action={formAction}>
                <input type="text" name="ID" placeholder="아이디를 입력하세요" required/><br/><br/>
                {state.error?.id && <p className="error">{state.error.id}</p>}
                <input type="password" name="PASSWORD" placeholder="비밀번호를 입력하세요" required/><br/>
                {state.error?.password && <p className="error">{state.error.password}</p>}
                <button type="submit">로그인</button><br/>
            </form>
        </div>

    )
}



