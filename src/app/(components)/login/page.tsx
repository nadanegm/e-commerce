"use client"
import React from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema } from '@/app/schema/login.schema'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { signIn } from 'next-auth/react'

export default function Login() {
  const router = useRouter()

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema)
  })

async function handleRegister(values: { email: string; password: string }) {
  console.log("Form submitted with values:", values)

  try {
    const response = await signIn("credentials", {
      redirect: false,
      callbackUrl: '/home',
      email: values.email,
      password: values.password
    })

    console.log("signIn response:", response)

    if (!response) {
      toast.error("No response from server. Please check your network or backend.")
      return
    }

    if (response.error) {
      toast.error("Login failed: " + response.error)
    } else if (response.ok && response.url) {
      toast.success("Login successful!")
      router.push(response.url)
    } else {
      console.warn("Unexpected login response:", response)
      toast.error("Unexpected login response. Please try again.")
    }
  } catch (err: any) {
    console.error("Login error:", err)
    toast.error("Something went wrong. Please try again.")
  }
}


  return (
    <div className='container w-[50%] mx-auto my-10 bg-gray-100 rounded-md p-10'>
      <h1 className='text-4xl text-green-700 text-center'>Login Now</h1>

      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(handleRegister)}>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email :</FormLabel>
                <FormControl>
                  <Input placeholder="email" type="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password :</FormLabel>
                <FormControl>
                  <Input placeholder="password" type="password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <button
            type="submit"
            className='text-white bg-green-700 py-3 rounded-md w-full mt-6'
          >
            Login
          </button>
        </form>
      </FormProvider>
    </div>
  )
}



  //   console.log(value);
  //   try{
  //   let response = await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signin',value)
  //   console.log(response)
  //   if(response.data.message == "success"){
  //     toast.success("Login is successful!!",{position:"top-center", duration:3000})
     
  //     router.push('/home')
  //   }
  //   } catch(err:any)
  //   {
  //     console.log(err.response.data.message)
  //     toast.error(err.response.data.messag,{position:"top-center", duration:3000})
  //   }
