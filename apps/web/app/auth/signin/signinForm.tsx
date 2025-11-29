"use client"

import SubmitButton from '@/components/ui/submitButton'
import { signIn } from '@/lib/auth'
import React, { useActionState } from 'react'

const SignInForm = () => {

    const [state,action] = useActionState(signIn,undefined);
      return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md border">
  <h2 className="text-2xl font-semibold mb-4 text-slate-900 text-center">Sign in to your account</h2>


        {state?.message && (
            <div className="text-sm text-red-500">{state.message}</div>
        )}
  <form className="space-y-4" action={action}>
  
    <div>
      <label className="block text-sm font-medium text-slate-600">Email</label>
      <input
        name="email"
        type="email"
        className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 placeholder-slate-400 
               focus:outline-none focus:ring-2 focus:ring-indigo-400"
        placeholder="you@example.com"
      />

        {state?.error?.email && (
            <div className="text-sm text-red-500">{state.error.email}</div>
        )}
    </div>

    {/* <!-- Password --> */}
    <div>
      <label className="block text-sm font-medium text-slate-600">Password</label>
      <input
        name="password"
        type="password"
        className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 placeholder-slate-400
               focus:outline-none focus:ring-2 focus:ring-indigo-400"
        placeholder="Your password"
      />

        {state?.error?.password && (
            <div className="text-sm text-red-500">{state.error.password}</div>
        )}
    </div>

    {/* <!-- Remember + Forgot --> */}
    {/* <div className="flex items-center justify-between">
      <label className="inline-flex items-center gap-2">
        <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-indigo-600" />
        <span className="text-sm text-slate-600">Remember me</span>
      </label>

      <a href="#" className="text-sm text-indigo-600 hover:underline">Forgot password?</a>
    </div> */}

    {/* <!-- Button --> */}
    <SubmitButton>Sign In</SubmitButton>

    <p className="text-center text-sm text-slate-500">
      Don’t have an account?
      <a href="/auth/signup" className="text-indigo-600 hover:underline">Sign Up</a>
    </p>
  </form>
</div>
</div>
  )
}

export default SignInForm
