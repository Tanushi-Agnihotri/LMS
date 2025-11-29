"use client";

import SubmitButton from '@/components/ui/submitButton';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import React, { useActionState } from 'react'
import { useFormState } from 'react-dom';
import { signUp } from '@/lib/auth';
import Link from 'next/link';

const SignUpForm = () => {

    const [state,action]= useActionState(signUp,undefined)
return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md border">
        
        <h1 className="text-2xl font-bold text-gray-900 text-center mb-6">
          Create an Account
        </h1>

        {state?.message && (
            <div className="text-sm text-red-500">{state.message}</div>
        )}

        <form action={action} className="space-y-5">

          {/* Name */}
          <div>
            <Label className="block text-sm font-medium text-gray-700">
              Full Name
            </Label>
            <Input
              name="name"
              type="text"
              placeholder="John Doe"
              className="w-full mt-2 px-4 py-2 border rounded-lg bg-gray-100 
                         focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            />
            {state?.error?.name && (
                <div className="text-sm text-red-500">{state.error.name}</div>
            )}
          </div>

          {/* Email */}
          <div>
            <Label className="block text-sm font-medium text-gray-700">
              Email Address
            </Label>
            <Input
              name="email"
              type="email"
              placeholder="example@email.com"
              className="w-full mt-2 px-4 py-2 border rounded-lg bg-gray-100 
                         focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            />
            {state?.error?.email && (
                <div className="text-sm text-red-500">{state.error.email}</div>
            )}
          </div>

          {/* Password */}
          <div>
            <Label className="block text-sm font-medium text-gray-700">
              Password
            </Label>
            <Input
              name="password"
              type="password"
              placeholder="••••••••"
              className="w-full mt-2 px-4 py-2 border rounded-lg bg-gray-100 
                         focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            />
            {state?.error?.password && (
                <div className="text-sm text-red-500">
                    <p>Password must:</p>
                    <ul>
                        {state.error.password.map((m,i)=>(
                            <li key={i}>{m}</li>
                        ))}
                    </ul>
                </div>
            )}
          </div>

            {/*SignUp Button */}
          <SubmitButton>Sign Up</SubmitButton>
        </form>

        <p className="text-center text-sm text-gray-600 mt-4">
          Already have an account?{" "}
          <a href="/auth/signin" className="text-blue-600 hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}

export default SignUpForm
