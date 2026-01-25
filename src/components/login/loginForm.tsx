import { useState } from "react"
import { useForm, type SubmitHandler } from "react-hook-form"
import { useNavigate } from "react-router"
import { login } from "@/api/auth"
import { Button } from "@components/ui/button"
import { Input } from "@components/ui/input"
import { useMutation } from "@tanstack/react-query"

type formFields = {
    personalNumber: string
}


export const LoginForm = () => {
    const navigate = useNavigate()
    const [personalNumber, setPersonalNumber] = useState<string>("")
    const [successMessage, setSuccessMessage] = useState<string>("")

    const {register, handleSubmit, formState: {isSubmitting, errors}, clearErrors, setError} = useForm<formFields>({});

    const {mutateAsync: loginUser} = useMutation({
        mutationFn: login,
    })

    const onSubmit: SubmitHandler<formFields> = async () => {
        const user = await loginUser(personalNumber)
        if (!user) {
            setError("personalNumber", {
                message: "User not found"
            })
            return;
        }
        setSuccessMessage("Login successful!")
        navigate("/")
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPersonalNumber(e.target.value)
        clearErrors("personalNumber")
    }

    return (
        <div className="flex flex-col justify-center items-center mt-50 relative">
            <div className="bg-red-500 w-1/5 rounded-t-lg text-white font-bold text-md p-2 text-center">
                <span >Login</span>
            </div>
            <form 
            className="flex flex-col justify-center items-center bg-neutral-900 w-1/5 h-60 rounded-b-lg border-b"
            onSubmit={handleSubmit(onSubmit)}
            >
            <div className="flex justify-center w-6/7">          
            <fieldset className={`border mb-18 rounded-sm w-6/7 ${errors.personalNumber? "border-red-500" : "border-amber-50"} `}>
                <legend className="text-gray-200 ml-2 text-sm font-bold">Personal Number</legend>
                <Input
                {...register("personalNumber", {
                    required: "Personal number is required",
                    pattern: {
                        value: /^[cms]\d{7,9}$/,
                        message: "Must start with c/m/s and 7-9 digits"

                    }
                })}
                value={personalNumber}
                name="personalNumber"
                onChange={handleInputChange}
                placeholder="s1234567"
                className=" p-2 border-none placeholder:text-gray-400 text-white focus-visible:ring-0 selection:bg-blue-500"
                required
                />
            </fieldset>
            </div>
            <div className="absolute mb-6 ">
            {errors.personalNumber && (<p className="text-red-500 text-xs">{errors.personalNumber.message}</p>)}
            {successMessage && (<p className="text-green-500 text-xs">{successMessage}</p>)}
            
            </div>

            
            <Button disabled={isSubmitting} className="bg-red-500 hover:bg-red-400 cursor-pointer text-white">
                {isSubmitting ? "Logging in..." : "Login"}
            </Button>
            </form>
        </div>
    )
}