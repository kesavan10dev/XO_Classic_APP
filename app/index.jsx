import { useState, useEffect } from "react";
import { Pressable, View, Text, StatusBar } from "react-native";

export default function Index() {

  const [board, setBoard] = useState(Array(9).fill(""));
  const isBoardFull = !board.includes("");
  const [first, setFirst] = useState(true);
  const [countXWins, setCountXWins] = useState(0);
  const [countYWins, setCountYWins] = useState(0);

  function winner(board) {
    const results = [
      [0,1,2],
      [3,4,5],
      [6,7,8],
      [0,3,6],
      [1,4,7],
      [2,5,8],
      [0,4,8],
      [2,4,6]
    ];

    for (let combo of results) {
      const [a, b, c] = combo;

      if (
        board[a] &&
        board[a] === board[b] &&
        board[a] === board[c]
      ) {
        return board[a]; // "X" or "O"
      }
    }

    return null;
  }

  const win = winner(board);
  useEffect(() => {
    if (win === "X") {
      setCountXWins(prev => prev + 1);
    } else if (win === "O") {
      setCountYWins(prev => prev + 1);
    }
  }, [win]);

  const handlePress = (index) => {
    if (board[index] !== "" || isBoardFull) return;

    const newBoard = [...board];
    newBoard[index] = first ? "X" : "O";
    setBoard(newBoard);
    setFirst(!first);
  };

  const playAgain = () => {
    setBoard(Array(9).fill(""));
    setFirst(win === "X" ? true : win === "O" ? false : first);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(""));
    setFirst(true);
  };

  return (
    <View className=" flex-1 justify-center items-center bg-black">
      <StatusBar barStyle={"light-content"} />

      <View className=" flex flex-row gap-4 justify-center items-center mt-14 mb-12">
        <Text className=" text-white text-5xl font-extrabold">{'{'}</Text>
        <Text className=" text-blue-500 text-5xl font-extrabold"> {countXWins > 0 ? countXWins : "X"} </Text>
        <Text className=" text-white text-5xl font-extrabold">|</Text>
        <Text className=" text-red-600 text-5xl font-extrabold"> {countYWins > 0 ? countYWins : "O"}</Text>
        <Text className=" text-white text-5xl font-extrabold">{'}'}</Text>
      </View>

      <View className=" max-w-[330px] flex-row flex-wrap justify-center items-center w-full mt-5 mb-8 py-2">
        {board.map((item, index) => (
          <Pressable
          disabled={!!win}
            key={index}
            className={`
              h-[100px] w-[100px] bg-black
              ${![2,5,8].includes(index) ? "border-r-4 border-white" : ""}
              ${index < 6 ? "border-b-4 border-white" : ""}
            `}
            onPress={() => handlePress(index)}>
            {item === "X" ? (
              <Text className=" text-blue-600 text-center text-7xl font-extrabold pt-3.5 pb-2">
                {item}
              </Text>
            ) : (
              <Text className=" text-red-600 text-center text-7xl font-extrabold pt-3.5 pb-2">
                {item}
              </Text>
            )}
          </Pressable>
        ))}

      </View>

      {win ? (
        <Text className="text-white text-2xl font-extrabold py-4">
          Player {win} Wins
        </Text>
      ) : isBoardFull ? (
        <Text className="text-white text-2xl font-extrabold py-4">
          Game Over, Match Tied...
        </Text>
      ) : (
        <Text className="text-white text-2xl font-bold py-4">
          Player {first ? "X" : "O"}'s Turn
        </Text>
      )}

      <Pressable
        className=" w-[80%] max-w-[400px] py-4 my-6 bg-black border border-white rounded-2xl"
        onPress={playAgain}>
        <Text className=" text-white text-center text-xl font-extrabold">
          PLay Again
        </Text>
      </Pressable>

      <Pressable
        className=" w-[80%] max-w-[400px] py-4 my-6 bg-black border border-white rounded-2xl"
        onPress={() => {
          resetGame();
          setCountXWins(0);
          setCountYWins(0);
      }}>
        <Text className=" text-white text-center text-xl font-extrabold">
          Reset
        </Text>
      </Pressable>
    </View>
  );
}
