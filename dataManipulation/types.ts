type Category = "Air_Velocity" | "CO2" | "Humidity" | "Temperature";

export type Result = {
  result: "_result";
  table: number;
  _time: string;
  category: Category;
  _start: string;
  _stop: string;
  _value: number;
};

type OutputContent = { time: string; value: number };

export type Output = Partial<Record<Category, OutputContent[]>>;
