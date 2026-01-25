import { useState, type ChangeEvent} from "react";
import DatePicker from "react-datepicker";
import { Calendar, Upload, X } from "lucide-react";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@components/ui/button";
import { Input } from "@components/ui/input";
import { Modal } from "@/components/modal";
import { Label } from "@components/ui/label";
import { QueryKeys } from "@/utils/queryKeys";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { UseAuth } from "@/hooks/UseAuth";
import { updateUser, type userUpdateFields } from "@/api/users";
import { setProfileImage } from "@/store/userImageSlice";
import { toggleModal } from "@/store/modalSlice";
import type { User } from "@debflix/schema";
import config from "~/public/config.json"


export const UserSettings = () => {
    const [file, setFile] = useState<File | undefined>(undefined)
    const dispatch = useAppDispatch();
    const queryClient = useQueryClient();
    const {user, refetchUser} = UseAuth();
    const formData = new FormData();
    const {userProfileImage} = useAppSelector((state) => state.userImage)
    const [image, setImage] = useState<string | undefined>(userProfileImage !== "" ? userProfileImage : undefined);
    
    const {
        register,
        handleSubmit,
        formState: { isSubmitting },
        setValue,
        getValues,
    } = useForm<userUpdateFields>({
        defaultValues: {
            firstName: user?.firstName,
            lastName: user?.lastName,
            birthDate: user?.birthDate != null ? new Date(user.birthDate) : new Date(),
        }
    });

    const [birthDate, setBirthDate] = useState<Date | null>(getValues("birthDate"));

    const {mutateAsync: updateProfile} = useMutation({
        mutationFn: updateUser,
        onSuccess: async () => {
            queryClient.setQueryData<User>([QueryKeys.auth], (old) => ({
                ...old!,
                firstName: getValues('firstName'),
                lastName: getValues('lastName'),
                birthDate: getValues('birthDate'),
            }));
            await queryClient.invalidateQueries({queryKey: [QueryKeys.auth]})
            refetchUser()
            console.log('Auth query after mutation:', queryClient.getQueryData([QueryKeys.auth]), getValues(`firstName`));
        }
    })

    const onSubmit: SubmitHandler<userUpdateFields> = async () => {
        formData.append(`firstName`, getValues(`firstName`)) ;
        formData.append(`lastName`, getValues(`lastName`));
        formData.append(`birthDate`, getValues(`birthDate`).toISOString())
        formData.append(`userId`, String(user?._id))

        if (file){
        formData.append(`profileImage`, file)
        }

        await updateProfile(formData)
        dispatch(toggleModal())
        const newImageUrl = `${config.S3_USERS_URL}/${user?._id}.png?t=${Date.now()}`;
        dispatch(setProfileImage(newImageUrl));
    }

    const handleDiscardButton = () => {
        dispatch(toggleModal());
    };

    const handleImage = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        setFile(file)

        if (!file || !file.type.startsWith('image/')) {
            console.error('Not an image');
            return;
        }
        setImage(URL.createObjectURL(file));
    }

    return (
        <Modal
        onClose={() => {
            dispatch(toggleModal());
        }}
        >
        <div className={"md:flex md:flex-col md:items-center md:justify-center relative top-25 left-20 sm:left-0 sm:w-full "}>
            <div className={"flex justify-between items-center bg-red-500 text-white rounded-t-lg text-md mt-35 p-1 w-full sm:ml-0 absolute -top-42 font-semibold"}>
                    <span className="mx-auto text-lg">Edit Profile</span>
                    <X
                        size={20}
                        onClick={() => dispatch(toggleModal())}
                        className="cursor-pointer ml-2"
                    />
            </div>
            <form className="flex flex-col p-2 justify-center items-center sm:w-80 border-b rounded-b-lg border-gray-400 bg-neutral-800 "
            onSubmit={handleSubmit(onSubmit)}
            >
            <div className="flex justify-center items-center mt-5 mb-5 ">
                <Label className="cursor-pointer" htmlFor="image">
                    {image ? 
                        <img className="h-38 w-42 object-cover rounded-sm" src={image} /> :
                        <div className="bg-white h-38 w-42 flex justify-center items-center">
                            <Upload />
                        </div>
                    }
                </Label>
                <Input name="profileImage" className="hidden" id="image" accept="img/*" type="file" onChange={handleImage} />
            </div>
            <fieldset className="border border-amber-50 mt-2 mb-4 rounded-sm w-60">
                <legend className="text-gray-200 ml-2 text-xs font-bold">First Name</legend>
                <Input
                {...register("firstName")}
                name="firstName"
                placeholder="First Name"
                className=" p-2 border-none placeholder:text-gray-400 text-white"
                required
                />
            </fieldset>

            <fieldset className="border border-amber-50 mt-2 mb-4 rounded-sm w-60">
                <legend className="text-gray-200 ml-2 text-xs font-bold">Last Name</legend>
                <Input
                {...register("lastName")}
                name="lastName"
                placeholder="Last Name"
                className=" p-2 border-none placeholder:text-gray-400 text-white "

                required
                />
                
            </fieldset>
            <fieldset className="border border-amber-50 mt-2 mb-4 rounded-sm w-60">
                <legend className="text-gray-200 ml-2 text-xs font-bold">Birth Date</legend>
                <div className="flex justify-center items-center">
                <DatePicker
                    required
                    selected={birthDate}
                    onChange={(date) => {
                        setBirthDate(date);
                        setValue("birthDate", date ?? new Date());      
                    }}
                    placeholderText="Date Selection"
                    dateFormat="dd/MM/yyyy"
                    showMonthDropdown
                    showYearDropdown
                    dropdownMode="select"
                    maxDate={new Date()}
                    className="block w-full p-2 bg-transparent border-none outline-none placeholder-gray-400 placeholder:text-sm text-white"
                />
                <Calendar color="white" size={22} className="ml-3" />
                </div>
            </fieldset>
            <div className="flex justify-center gap-5 mb-5">
                <Button
                onClick={handleDiscardButton}
                className="bg-transparent border-1 p-2 cursor-pointer"
                >
                Discard
                </Button>
                <Button
                className={`bg-white text-black border-1 cursor-pointer hover:bg-gray-200 ${
                    isSubmitting ? "opacity-50 cursor-default" : ""
                }`}
                disabled={isSubmitting}
                >
                {isSubmitting ? "Saving..." : "Save"}
                </Button>
            </div>
            </form>
        </div>
        </Modal>
    );
};