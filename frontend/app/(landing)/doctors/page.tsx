"use client";

import {
  FormEvent,
  memo,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { Search, Stethoscope } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/component/common/skeleton";
import Pagination from "@/component/common/pagination";
import DoctorCard from "@/component/layout/landing/DoctorCard";
import { useAppDispatch, useAppSelector } from "@/services/helper/redux";
import { getAllDoctors } from "@/features/redux-toolkit/slice/doctor.slice";

const PAGE_SIZE = 6;

function DoctorsPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    data: doctors,
    loading,
    error,
  } = useAppSelector((state) => state.doctor);
  const role = useAppSelector((state) => state.auth.role);
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [query, setQuery] = useState({ search: "", specialization: "" });
  const [page, setPage] = useState(1);
  const specialties = useMemo(
    () => [...new Set(doctors.map((doctor) => doctor.specialization))].sort(),
    [doctors],
  );
  const pageCount = Math.ceil(doctors.length / PAGE_SIZE);
  const visible = doctors.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const fetchDoctors = useCallback(() => {
    void dispatch(getAllDoctors(query))
      .unwrap()
      .catch((message: string) => toast.error(message));
  }, [dispatch, query]);
  useEffect(() => {
    fetchDoctors();
  }, [fetchDoctors]);
  const searchDoctors = useCallback(
    (event: FormEvent) => {
      event.preventDefault();
      setPage(1);
      setQuery({ search: search.trim(), specialization: specialty });
    },
    [search, specialty],
  );
  const clearFilters = useCallback(() => {
    setSearch("");
    setSpecialty("");
    setPage(1);
    setQuery({ search: "", specialization: "" });
  }, []);
  const bookDoctor = useCallback(
    (doctorId: string) => {
      if (role !== "user") {
        toast.error("Sign in as a patient to book an appointment.");
        router.push("/login");
        return;
      }
      router.push(`/book-appointment/${doctorId}`);
    },
    [role, router],
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="max-w-2xl">
        <Badge variant="secondary" className="gap-1.5 rounded-full px-3 py-1">
          <Stethoscope className="size-3.5" />
          Our specialists
        </Badge>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
          Find care that feels right.
        </h1>
        <p className="mt-4 text-lg leading-7 text-muted-foreground">
          Explore our doctors and choose an appointment time that works for you.
        </p>
      </div>
      <form
        onSubmit={searchDoctors}
        className="mt-9 grid gap-3 rounded-2xl border border-border bg-card p-4 sm:grid-cols-[1fr_15rem_auto] sm:p-5"
      >
        <label className="relative">
          <span className="sr-only">Search by doctor name</span>
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search doctors by name"
            className="h-11"
          />
        </label>
        <label>
          <span className="sr-only">Filter by specialty</span>
          <select
            value={specialty}
            onChange={(event) => setSpecialty(event.target.value)}
            className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="">All specialties</option>
            {specialties.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <Button type="submit" className="h-11 px-6">
          <Search className="mr-2 size-4" />
          Search
        </Button>
      </form>
      <div className="mt-10">
        <h2 className="text-xl font-semibold">Available doctors</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {loading.get
            ? "Finding specialists…"
            : error.get ||
              `${doctors.length} ${doctors.length === 1 ? "specialist" : "specialists"} found`}
        </p>
      </div>
      {loading.get ? (
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <Card key={index} className="rounded-2xl">
              <CardContent className="grid gap-4 p-6">
                <Skeleton className="size-12 rounded-xl" />
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-16 w-full rounded-xl" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : doctors.length ? (
        <>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((doctor) => (
              <DoctorCard
                key={doctor._id}
                doctor={doctor}
                onBook={bookDoctor}
              />
            ))}
          </div>
          <Pagination
            pageCount={pageCount}
            currentPage={page}
            onPageChange={setPage}
            className="mt-6"
          />
        </>
      ) : (
        <Card className="mt-5 rounded-2xl border-dashed">
          <CardContent className="flex flex-col items-center py-16 text-center">
            <Stethoscope className="size-7 text-muted-foreground" />
            <h3 className="mt-5 font-semibold">No doctors found</h3>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Try another search, or check back later for new available
              specialists.
            </p>
            <Button variant="outline" className="mt-5" onClick={clearFilters}>
              Clear filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default memo(DoctorsPage);
