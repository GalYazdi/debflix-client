import { useState } from "react";
import DatePicker from "react-datepicker";
import { Calendar, X } from "lucide-react";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import type { Movie } from "@debflix/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Button } from "@components/ui/button";
import { Input } from "@components/ui/input";
import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@components/ui/select";
import { SelectGroup } from "@radix-ui/react-select";
import { QueryKeys } from "@/utils/queryKeys";
import { fetchSearchedMovie } from "@/api/movies";
import "react-datepicker/dist/react-datepicker.css";
import { Badge } from "@components/ui/badge";

import { Modal } from "@/components/modal";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleModal } from "../../store/modalSlice";
import { addActor } from "../../api/actors";
import {
  resetForm,
  setFirstName,
  setLastName,
  setGender,
  addMovie,
  deleteMovie,
} from "../../store/ActorFormSlice";


type formFields = {
  firstName: string;
  lastName: string;
  gender: "male" | "female";
};

export const ActorForm = () => {
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [movieTitle, setMovieTitle] = useState<string >('');

  const dispatch = useAppDispatch();
  const { firstName, lastName, gender, actorMovies } = useAppSelector(
    (state) => state.actorForm
  );
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
    setValue
  } = useForm<formFields>({});

  const { mutateAsync: addActorMutation } = useMutation({
    mutationFn: addActor,
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: [QueryKeys.actors]})
    }
  });

  const onSubmit: SubmitHandler<formFields> = async (data) => {

    if (!birthDate) {
      return;
    }

    try {
      const finalData = {
        ...data,
        birthDate,
        movies: actorMovies,
      };
      await addActorMutation(finalData);

    } catch (e) {
      if (axios.isAxiosError(e)) {
        console.log("error:", e.message);

      }
    }
    dispatch(toggleModal());
    dispatch(resetForm());
  };

  const {data: queryMovies} = useQuery<Movie[]>({
    queryKey: [QueryKeys.movieExist, movieTitle],
    queryFn: () => fetchSearchedMovie(movieTitle),
    enabled: !!movieTitle
  })

  const handleAddMovie = (movie: Movie) => {
    
    if (actorMovies.some((movie) => movie.title.toLowerCase() === movieTitle)) {
      alert("You already chose this movie")
      return;
    }
    dispatch(addMovie(movie));
    setMovieTitle('');
  };

  const handleDiscardButton = () => {
    dispatch(toggleModal());
    dispatch(resetForm());
  };

  return (
    <Modal
      onClose={() => {
        dispatch(toggleModal());
      }}
    >
      <div className={"md:flex md:flex-col md:items-center md:justify-center relative top-25 left-20 sm:left-0 sm:w-full "}>
        <div className={"flex justify-between items-center bg-red-500 text-white rounded-t-lg text-md mt-35 p-1 w-full sm:ml-0 absolute -top-42"}>
          <span>New Actor</span>
          <X
            size={20}
            onClick={() => dispatch(toggleModal())}
            className="cursor-pointer"
          />
        </div>
        <form className="flex flex-col p-2 justify-center items-center sm:w-80 border-b rounded-b-lg border-gray-400 bg-neutral-800 "
        onSubmit={handleSubmit(onSubmit)}>
          <div className="flex justify-center items-center bg-white mt-5 mb-5 h-38 w-42">
            <X />
          </div>
          <fieldset className="border border-amber-50 mt-2 mb-4 rounded-sm w-60">
            <legend className="text-gray-200 ml-2 text-xs font-bold">First Name</legend>
            <Input
              {...register("firstName")}
              value={firstName}
              name="firstName"
              onChange={(e) => dispatch(setFirstName(e.target.value))}
              placeholder="First Name"
              className=" p-2 border-none placeholder:text-gray-400 text-white"
              required
            />
          </fieldset>

          <fieldset className="border border-amber-50 mt-2 mb-4 rounded-sm w-60">
            <legend className="text-gray-200 ml-2 text-xs font-bold">Last Name</legend>
            <Input
              {...register("lastName")}
              value={lastName}
              name="lastName"
              onChange={(e) => dispatch(setLastName(e.target.value))}
              placeholder="Last Name"
              className=" p-2 border-none placeholder:text-gray-400 text-white "

              required
            />
            
          </fieldset>
          <fieldset className="border border-amber-50 mt-2 mb-4 rounded-sm w-60">
            <legend className="text-gray-200 ml-2 text-xs font-bold">Gender</legend>
            <Select 
              {...register("gender")}
              name="gender"
              defaultValue={gender}
              onValueChange={(val) => 
                {dispatch(setGender(val as "male" | "female"));
                setValue('gender', val as "male" | "female") }}
              required
            >
              <SelectTrigger className="flex w-60 border-none cursor-pointer text-white placeholder-gray-400">
                <SelectValue placeholder="Gender Selection"  />
              </SelectTrigger>
              <SelectContent className="w-60 h-20 z-100 ">
                <SelectGroup >
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                </SelectGroup>
                </SelectContent>
            </Select>
            
          </fieldset>
          <fieldset className="border border-amber-50 mt-2 mb-4 rounded-sm w-60">
            <legend className="text-gray-200 ml-2 text-xs font-bold">Birth Date</legend>
            <div className="flex justify-center items-center">
              <DatePicker
                required
                selected={birthDate}
                onChange={(date) => setBirthDate(date)}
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

          <fieldset className="border border-amber-50 mt-2 mb-6 rounded-sm w-60">
            <legend className="text-gray-200 ml-2 text-xs font-bold">Movies</legend>
            <div className="flex flex-row-reverse justify-between items-center">
              <Select 
              name="movie"
              defaultValue={movieTitle}  
              onValueChange={(val) => {
                const selectedMovie = queryMovies?.find((movie) => movie.title === val);
                if (selectedMovie) {
                handleAddMovie(selectedMovie);
                }
                  else {
                  setMovieTitle(val);
                  }
              }}>
              <SelectTrigger className="flex w-full border-none cursor-pointer text-white placeholder-gray-400" >
                <SelectValue placeholder="Select a movie"/>
              </SelectTrigger>
              <SelectContent className="w-60 h-50 z-100 absolute -top-13" >
                <SelectGroup >
                <Input
                name="nameMovie"
                placeholder="Movie Name"
                className=" p-2 border-none placeholder:text-gray-400 text-black"
                onChange={(e) => {setMovieTitle(e.target.value); }}
                onBlur={(e) => e.preventDefault()}
              />
                <SelectLabel>Movies</SelectLabel>
                {Array.isArray(queryMovies) && queryMovies.map((movie) => 
                    (<SelectItem 
                    value={movie.title}>{movie.title}</SelectItem>)
                  )}
                </SelectGroup>
                </SelectContent>
              </Select>
              </div>
          </fieldset>

          {actorMovies?.length > 0 && (
            <div className="flex  flex-wrap ml-8 text-white mb-6 gap-7 max-h-[100px] overflow-y-auto p-1">
              {actorMovies.map((movie) => (
                <div className="relative" key={String(movie._id)}>
                <Badge variant="secondary">{movie?.title}</Badge>
                  <div className="flex justify-center items-center cursor-pointer absolute bg-red-600 -right-1 -top-1 rounded-full">
                    <X
                      onClick={() => dispatch(deleteMovie(String(movie?._id)))}
                      size={13}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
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
