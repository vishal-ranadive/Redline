/* eslint-disable @next/next/no-img-element */
// 'use client';


import { Checkbox } from 'primereact/checkbox';
import { Button } from 'primereact/button';
import { Password } from 'primereact/password';

import { InputText } from 'primereact/inputtext';

import { useLocation, useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../app/hook';
import {useState, type FormEvent } from 'react';
import { login } from '../features/auth/authSlice';
import './Login.scss'
const LoginPage = () => {

  const [checked, setChecked] = useState(false);
  const dispatch = useAppDispatch();

  const [username, setUsername] = useState('admin@example.com');
  const [password, setPassword] = useState('password');
  const navigate = useNavigate();
  const location = useLocation() as any;
  const from = location.state?.from?.pathname || '/dashboard';

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const res = await dispatch(login({ username, password }));
    console.log(res);
    if ((res as any).meta.requestStatus === 'fulfilled') {
      navigate(from, { replace: true });
    }
  };


    return (
        <div
            style={{
                display: 'flex',
                minHeight: '100vh',
                background: 'linear-gradient(90deg, #f8fafc 60%, #e0e7ef 100%)',
                alignItems: 'stretch'
            }}
        >
            {/* Left Side */}
            <div
                style={{
                    width: '100%',
                    maxWidth: 480,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '48px 24px',
                    background: '#fff',
                    boxShadow: '0 0 32px 0 rgba(16,30,54,0.06)',
                    zIndex: 1
                }}
            >
                <img
                    src={`/layout/images/redline-logo.png`}
                    alt="Logo"
                    style={{ marginBottom: 0, width: '60%', height: 'auto' }}
                />
                <div
                    style={{
                        width: '100%',
                        maxWidth: 340,
                        padding: '32px 28px',
                        borderRadius: 18,
                        background: '#f9fafb',
                        boxShadow: '0 2px 16px 0 rgba(16,30,54,0.07)'
                    }}
                >
                    <form
                        onSubmit={
                        onSubmit}
                    >
                        <div style={{ marginBottom: 20 }}>
                            <label htmlFor="email1" style={{ fontWeight: 600, fontSize: 16, marginBottom: 8, display: 'block' }}>
                                Email
                            </label>
                            <InputText
                                id="email1"
                                type="text"
                                placeholder="Email address"
                                className="w-full p-ripple"
                                style={{ padding: '0.75rem', fontSize: 16 }}
                            />
                        </div>
                        <div style={{ marginBottom: 20 }}>
                            <label htmlFor="password1" style={{ fontWeight: 600, fontSize: 16, marginBottom: 8, display: 'block' }}>
                                Password
                            </label>
                            <Password
                                inputId="password1"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                placeholder="Password"
                                toggleMask
                                className="w-full"
                                inputClassName="w-full p-3 p-ripple"
                                style={{ fontSize: 16,  }}
                            />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <Checkbox
                                    inputId="rememberme1"
                                    checked={checked}
                                    onChange={e => setChecked(e.checked ?? false)}
                                    className="mr-2"
                                />
                                <label htmlFor="rememberme1" style={{ marginLeft: 8, fontSize: 14 }}>Remember me</label>
                            </div>
                            <a
                                className="font-medium no-underline text-right cursor-pointer"
                                style={{ color: '#2563eb', fontSize: 14 }}
                            >
                                Forgot password?
                            </a>
                        </div>
                        <Button label="Sign In" className="w-full p-3 text-xl p-ripple" type="submit" />
                    </form>
                </div>
            </div>
            {/* Right Side */}
            <div
                style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'transparent'
                }}
            >
                {/* Replace with your actual image */}
                <img
                    src="/layout/images/meu.png"
                    alt="Login Illustration"
                    style={{ maxWidth: '100%', height: 'auto', opacity: 0.95 }}
                />
            </div>
        </div>
    );
};

export default LoginPage;