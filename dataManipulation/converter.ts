import { results } from "./result";
import { Output, Result } from "./types";

const converter = (results: Result[]): Output => {
  const output: Output = {};
  results.forEach((result) => {
    if (!output[result.category]) output[result.category] = [];
    output[result.category]!.push({
      time: result._time,
      value: result._value,
    });
  });
  return output;
};

console.log("Converter:", converter(results));

const reducer = (results: Result[]): Output => {
  return results.reduce((acc: Output, curr: Result) => {
    if (!acc[curr.category]) acc[curr.category] = [];
    acc[curr.category]!.push({ time: curr._time, value: curr._value });
    return acc;
  }, {});
};

console.log("Reducer:", reducer(results));
