"use client"
import {Button} from "@nextui-org/react";
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Input } from "@nextui-org/react"
import { httpPost } from "@/lib/api";
import Link from "next/link";

export default function Register() {
    const { t, i18n } = useTranslation();
    const langName = i18n.language;
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [email, setEmail] = useState('');
    const [isUsernameInvalid, setIsUsernameInvalid] = useState(false);
    const [errorMessageUsername, setErrorMessageUsername] = useState('');
    const [isPasswordInvalid, setIsPasswordInvalid] = useState(false);
    const [errorMessagePassword, setErrorMessagePassword] = useState('');
    const [isConfirmPasswordInvalid, setIsConfirmPasswordInvalid] = useState(false);
    const [errorMessageConfirmPassword, setErrorMessageConfirmPassword] = useState('');
    const [isEmailInvalid, setIsEmailInvalid] = useState(false);
    const [errorMessageEmail, setErrorMessageEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const validateForm = () => {
        let isValid = true;

        // 验证用户名
        if (!username.trim()) {
            setIsUsernameInvalid(true);
            setErrorMessageUsername(t('profile.usernameRequired'));
            isValid = false;
        } else if (username.length < 3) {
            setIsUsernameInvalid(true);
            setErrorMessageUsername(t('profile.usernameMinLength'));
            isValid = false;
        } else {
            setIsUsernameInvalid(false);
            setErrorMessageUsername('');
        }

        // 验证密码
        if (!password) {
            setIsPasswordInvalid(true);
            setErrorMessagePassword(t('profile.passwordRequired'));
            isValid = false;
        } else if (password.length < 6) {
            setIsPasswordInvalid(true);
            setErrorMessagePassword(t('profile.passwordMinLength'));
            isValid = false;
        } else {
            setIsPasswordInvalid(false);
            setErrorMessagePassword('');
        }

        // 验证确认密码
        if (!confirmPassword) {
            setIsConfirmPasswordInvalid(true);
            setErrorMessageConfirmPassword(t('profile.confirmPasswordRequired'));
            isValid = false;
        } else if (password !== confirmPassword) {
            setIsConfirmPasswordInvalid(true);
            setErrorMessageConfirmPassword(t('profile.passwordMismatch'));
            isValid = false;
        } else {
            setIsConfirmPasswordInvalid(false);
            setErrorMessageConfirmPassword('');
        }

        // 验证邮箱（可选）
        if (!email) {
            setIsEmailInvalid(true);
            setErrorMessageEmail(t('profile.emailInvalid'));
            isValid = false;
        } else {
            setIsEmailInvalid(false);
            setErrorMessageEmail('');
        }

        return isValid;
    };

    const register = async () => {
        if (!validateForm()) {
            return;
        }

        setIsLoading(true);
        try {
            const payload = {
                username: username.trim(),
                password,
                email: email.trim() || undefined,
            };
            
            const result: any = await httpPost(`${window.location.origin}/api/register`, payload);
            
            if (result) {
                window.enqueueSnackbar(t('profile.registerSuccess'), { variant: "success" });
                // 注册成功后跳转到登录页面
                window.location.href = `${window.location.origin}/en/login`;
            } else {
                window.enqueueSnackbar(result?.msg || t('profile.registerFailed'), { variant: "error" });
            }
        } catch (error) {
            console.error('Register error:', error);
            window.enqueueSnackbar(t('profile.registerFailed'), { variant: "error" });
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <section className="h-128 flex flex-col justify-center items-center">
            <div className="text-2xl font-bold my-4">{t('profile.registerTitle')}</div>
            
            <Input
                value={username}
                type="text"
                label={t('profile.username')}
                variant="bordered"
                isInvalid={isUsernameInvalid}
                color={isUsernameInvalid ? "danger" : "default"}
                errorMessage={errorMessageUsername}
                onValueChange={(value: string) => {
                    setUsername(value);
                }}
                className="w-full md:w-96 mt-5"
                autoFocus
            />
            
            <Input
                value={email}
                type="email"
                label={t('profile.email')}
                variant="bordered"
                isInvalid={isEmailInvalid}
                color={isEmailInvalid ? "danger" : "default"}
                errorMessage={errorMessageEmail}
                onValueChange={(value: string) => {
                    setEmail(value);
                }}
                className="w-full md:w-96 mt-5"
            />
            
            <Input
                value={password}
                type="password"
                label={t('profile.password')}
                variant="bordered"
                isInvalid={isPasswordInvalid}
                color={isPasswordInvalid ? "danger" : "default"}
                errorMessage={errorMessagePassword}
                onValueChange={(value: string) => {
                    setPassword(value);
                }}
                className="w-full md:w-96 mt-5"
            />
            
            <Input
                value={confirmPassword}
                type="password"
                label={t('profile.confirmPassword')}
                variant="bordered"
                isInvalid={isConfirmPasswordInvalid}
                color={isConfirmPasswordInvalid ? "danger" : "default"}
                errorMessage={errorMessageConfirmPassword}
                onValueChange={(value: string) => {
                    setConfirmPassword(value);
                }}
                className="w-full md:w-96 mt-5"
            />
            <Button
                color="primary"
                className="w-full md:w-96 text-xl mt-5"
                onClick={register}
                isLoading={isLoading}
                disabled={isLoading}
            >
                {t('profile.register')}
            </Button>
            
            <div className="mt-4 text-center">
                <span className="text-gray-600">{t('profile.alreadyHaveAccount')} </span>
                <Link href={`/${langName}/login`} className="text-blue-600 hover:text-blue-800 underline">
                    {t('profile.login')}
                </Link>
            </div>
        </section>
    );
}

