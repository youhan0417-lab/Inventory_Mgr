"use client";

import { login } from "@/lib/action"
import { useActionState } from "react"

export default function LoginForm(){
    const[state, formAction] = useActionState(login, {})
    return(
        <div className="login-wrapper">
            <form action={formAction}>
                <input type="text" name="ID" placeholder="아이디를 입력하세요" required/><br/>
                {state.error?.id && <p className="error">{state.error.id}</p>}
                <input type="password" name="PASSWORD" placeholder="비밀번호를 입력하세요" required/><br/>
                {state.error?.password && <p className="error">{state.error.password}</p>}
                <button type="submit">로그인</button>
            </form>
        </div>
    )
}