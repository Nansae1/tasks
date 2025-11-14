// "use client";
// import * as React from "react";
// import { Check, ChevronsUpDown } from "lucide-react";

// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import {
//   Command,
//   CommandEmpty,
//   CommandGroup,
//   CommandInput,
//   CommandItem,
//   CommandList,
// } from "@/components/ui/command";
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover";

// const frameworks = [
//   {
//     value: "mongolia",
//     label: "Mongolia",
//   },
//   {
//     value: "germany",
//     label: "Germany",
//   },
//   {
//     value: "china",
//     label: "China",
//   },
//   {
//     value: "austria",
//     label: "Austria",
//   },
//   {
//     value: "france",
//     label: "France",
//   },
// ];

// export default function ComboboxDemo() {
//   const [open, setOpen] = React.useState(false);
//   const [value, setValue] = React.useState("");

//   return (
//     <div className="flex justify-center items-center h-screen w-screen">
//       <Popover open={open} onOpenChange={setOpen}>
//         <PopoverTrigger asChild>
//           <Button
//             variant="outline"
//             role="combobox"
//             aria-expanded={open}
//             className="w-[200px] justify-between"
//           >
//             {value
//               ? frameworks.find((framework) => framework.value === value)?.label
//               : "Select framework..."}
//             <ChevronsUpDown className="opacity-50" />
//           </Button>
//         </PopoverTrigger>
//         <PopoverContent className="w-[200px] p-0">
//           <Command>
//             <CommandInput placeholder="Search framework..." className="h-9" />
//             <CommandList>
//               <CommandEmpty>No framework found.</CommandEmpty>
//               <CommandGroup>
//                 {frameworks.map((framework) => (
//                   <CommandItem
//                     key={framework.value}
//                     value={framework.value}
//                     onSelect={(currentValue) => {
//                       setValue(currentValue === value ? "" : currentValue);
//                       setOpen(false);
//                     }}
//                   >
//                     {framework.label}
//                     <Check
//                       className={cn(
//                         "ml-auto",
//                         value === framework.value ? "opacity-100" : "opacity-0"
//                       )}
//                     />
//                   </CommandItem>
//                 ))}
//               </CommandGroup>
//             </CommandList>
//           </Command>
//         </PopoverContent>
//       </Popover>
//     </div>
//   );
// }

"use client";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export default function Tictactoe() {
  const [board, setBoard] = useState(["", "", "", "", "", "", "", "", ""]);
  const [turn, setTurn] = useState("X");
  const [winner, setWinner] = useState(null);
  const [A, setA] = useState(0);

  const handleClick = (index) => () => {
    const newBoard = [...board];
    if (newBoard[index] !== "") return;
    newBoard[index] = turn;
    setBoard(newBoard);
    setTurn(turn === "X" ? "O" : "X");
  };

  useEffect(() => {
    const checkWinner = () => {
      if (board[0] === board[1] && board[1] === board[2] && board[0] !== "") {
        setWinner(board[0]);
      } else if (
        board[3] === board[4] &&
        board[4] === board[5] &&
        board[3] !== ""
      ) {
        setWinner(board[3]);
      } else if (
        board[6] === board[7] &&
        board[7] === board[8] &&
        board[6] !== ""
      ) {
        setWinner(board[6]);
      } else if (
        board[0] === board[4] &&
        board[4] === board[8] &&
        board[0] !== ""
      ) {
        setWinner(board[0]);
      } else if (
        board[2] === board[4] &&
        board[4] === board[6] &&
        board[2] !== ""
      ) {
        setWinner(board[2]);
      } else if (
        board[0] === board[3] &&
        board[3] === board[6] &&
        board[0] !== ""
      ) {
        setWinner(board[0]);
      } else if (
        board[1] === board[4] &&
        board[4] === board[7] &&
        board[2] !== ""
      ) {
        setWinner(board[1]);
      } else if (
        board[2] === board[5] &&
        board[5] === board[8] &&
        board[2] !== ""
      ) {
        setWinner(board[2]);
      }
    };

    checkWinner();
  }, [board]);

  if (winner) {
    return (
      <div className="justify-center items-center h-full w-full">
        Winner {winner}
      </div>
    );
  }
  return (
    <div className="flex justify-center items-center h-screen w-screen">
      <div className="grid grid-cols-3 h-225 w-225 bg-amber-100">
        {board.map((item, index) => (
          <div
            key={index}
            className="w-75 h-75 border flex justify-center items-center text-3xl font-bold hover:bg-gray-200 border-black"
            onClick={handleClick(index)}
          >
            {item}
          </div>
        ))}
      </div>
      <div>{A}</div>
      <Button
        onClick={() => {
          setA((prev) => prev + 1);
        }}
      >
        Add
      </Button>
    </div>
  );
}
