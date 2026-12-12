"use client";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useShop, type Shipping } from "../shop";
import { Icon } from "../ui";
import { CheckoutActions } from "./actions";
const countries: Record<string, string[]> = {
  Taiwan: [
    "Taipei City",
    "New Taipei City",
    "Taoyuan City",
    "Taichung City",
    "Tainan City",
    "Kaohsiung City",
    "Hsinchu City",
    "Keelung City",
    "Chiayi City",
    "Other",
  ],
  Japan: ["Tokyo", "Osaka", "Kyoto", "Other"],
  "United States": ["Los Angeles", "New York", "San Francisco", "Other"],
  Other: ["Other"],
};

export function InformationForm({
  shipping,
  query,
}: {
  shipping: Shipping | null;
  query: string;
}) {
  const { setShipping } = useShop();
  const router = useRouter();
  const [country, setCountry] = useState(shipping?.country ?? "");
  const [city, setCity] = useState(shipping?.city ?? "");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setShipping({
      name: String(fields.get("name")).trim(),
      email: String(fields.get("email")).trim(),
      phone: String(fields.get("phone")).trim(),
      country,
      city,
      address: String(fields.get("address")).trim(),
    });
    router.push("/checkout/payment" + query);
  }

  return (
    <form onSubmit={submit}>
      <fieldset className="min-w-0">
        <legend className="mb-2 text-xl/6 font-normal text-black">
          Contact information
        </legend>
        <input
          className="field"
          type="email"
          name="email"
          aria-label="Email"
          placeholder="Email"
          autoComplete="email"
          defaultValue={shipping?.email}
          required
        />
        <label className="mt-2 flex min-h-6 cursor-pointer items-center gap-2 text-sm/[21px] text-muted">
          <input
            className="size-5 flex-none accent-brand"
            type="checkbox"
            defaultChecked
          />
          <span>Keep me up to date on news and special offers</span>
        </label>
      </fieldset>
      <fieldset className="mt-5 min-w-0 md:mt-8">
        <legend className="mb-2 text-xl/6 font-normal text-black">
          Shipping address
        </legend>
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
          <input
            className="field"
            name="name"
            aria-label="Name"
            placeholder="Name"
            autoComplete="shipping name"
            defaultValue={shipping?.name}
            required
          />
          <input
            className="field"
            type="tel"
            name="phone"
            aria-label="Phone"
            placeholder="Phone"
            autoComplete="shipping tel"
            defaultValue={shipping?.phone}
            required
          />
          <label className="relative [&_select]:appearance-none [&_select]:pr-10 [&_svg]:pointer-events-none [&_svg]:absolute [&_svg]:top-4 [&_svg]:right-4">
            <span className="sr-only">Country/Region</span>
            <select
              className="field"
              autoComplete="shipping country-name"
              required
              value={country}
              onChange={(event) => {
                setCountry(event.target.value);
                setCity("");
              }}
            >
              <option value="">Country/Region</option>
              {Object.keys(countries).map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
            <Icon name="dropdown" />
          </label>
          <label className="relative [&_select]:appearance-none [&_select]:pr-10 [&_svg]:pointer-events-none [&_svg]:absolute [&_svg]:top-4 [&_svg]:right-4">
            <span className="sr-only">City</span>
            <select
              className="field"
              autoComplete="shipping address-level2"
              required
              value={city}
              onChange={(event) => setCity(event.target.value)}
            >
              <option value="">City</option>
              {(countries[country] ?? []).map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
            <Icon name="dropdown" />
          </label>
          <input
            className="field col-span-full"
            name="address"
            aria-label="Address"
            placeholder="Address"
            autoComplete="shipping street-address"
            defaultValue={shipping?.address}
            required
          />
        </div>
      </fieldset>
      <CheckoutActions
        back={"/cart" + query}
        backText="Return to cart"
        submitText="Continue to payment"
      />
    </form>
  );
}
