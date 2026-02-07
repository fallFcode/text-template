import Button from "./button";

export default function Input({
  legend,
  ...props
}: Readonly<{
  legend: string;
  [key: string]: any;
}> &
  React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <fieldset className="fieldset">
      <legend className="fieldset-legend">{legend}</legend>
      <input type="text" className="input" placeholder="Type here" {...props} />
    </fieldset>
  );
}
