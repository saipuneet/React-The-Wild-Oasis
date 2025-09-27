import { getToday } from "../utils/helpers";
import supabase from "./supabase";
import PAGE_SIZE from "../utils/constants";
import { isToday } from "date-fns";

export async function getBookings({ filter, sortBy, page }) {
  let query = supabase
    .from("bookings")
    .select(
      "id,created_at,startDate,endDate,numNights,numGuests,status,totalPrice,cabins(name),Guests(fullName,email)",
      { count: "exact" }
    );
  //FILTER
  if (filter) query.eq(filter.field, filter.value);
  //SORT
  if (sortBy)
    query = query.order(sortBy.field, {
      ascending: sortBy.direction === "asc",
    });

  //Pagination

  if (page) {
    const from = (page - 1) * PAGE_SIZE;
    const to = from + (PAGE_SIZE - 1);
    query = query.range(from, to);
  }
  const { data, error, count } = await query;

  if (error) {
    console.error(error);
    throw new Error("Bookings could not be loaded");
    //return { data: [], count: 0 };
  }

  return { data: data ?? [], count: count ?? 0 };
}

// Get a single booking by IDF
export async function getBooking(id) {
  const { data, error } = await supabase
    .from("bookings")
    .select(`*,cabins(*),Guests(*)`)
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking not found");
  }

  return data;
}

// Get bookings after a specific date
export async function getBookingsAfterDate(date) {
  const { data, error } = await supabase
    .from("bookings")
    .select("created_at, totalPrice, extrasPrice")
    .gte("created_at", date)
    .lte("created_at", getToday({ end: true }));

  if (error) {
    console.error(error);
    throw new Error("Bookings could not be loaded");
  }
  return data;
}

// Get stays after a specific start date
export async function getStaysAfterDate(date) {
  const { data, error } = await supabase
    .from("bookings")
    .select("*, Guests(fullName)")
    .gte("startDate", date)
    .lte("startDate", getToday());

  if (error) {
    console.error(error);
    throw new Error("Bookings could not be loaded");
  }
  return data;
}

// Get today’s check-ins/check-outs
export async function getStaysTodayActivity() {
  const { data, error } = await supabase
    .from("bookings")
    .select("*, Guests(fullName, nationality, countryFlag)")
    .order("created_at");

  if (error) {
    console.error(error);
    throw new Error("Bookings could not get loaded");
  }

  // Filter for today in JS
  const todayActivities = data.filter((stay) => {
    if (stay.status === "unconfirmed") {
      return isToday(new Date(stay.startDate));
    }
    if (stay.status === "checked-in") {
      return isToday(new Date(stay.endDate));
    }
    return false;
  });

  return todayActivities;
}
// Update booking
export async function updateBooking(id, obj) {
  const { data, error } = await supabase
    .from("bookings")
    .update(obj)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking could not be updated");
  }
  return data;
}

// Delete booking
export async function deleteBooking(id) {
  const { data, error } = await supabase.from("bookings").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Booking could not be deleted");
  }
  return data;
}
