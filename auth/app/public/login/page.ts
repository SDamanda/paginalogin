"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();
        if (email === 'user@teste.com' && senha === '123456') {
            document.cookie = "token=tokenvalido; path=/";
            router.push('/private/dashboard');
        } else {
            alert('Dados inválidos');
        }
    }
    return
}