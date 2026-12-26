import TicTacToeBoard from "~/components/TicTacToe";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-24">
      <h1 className="text-3xl font-bold mb-8 text-center">Tic Tac Toe</h1>
      <TicTacToeBoard />
      <p className="mt-8 max-w-sm text-center text-sm text-muted-foreground">
        Made for the{" "}
        <a className="underline" href="https://www.purduehackers.com/">Purdue Hackers</a>{" "}
        workshop on peer-to-peer games.{" "}
        <a className="underline" href="https://github.com/purduehackers/p2p-workshop-web">
          See how the WebRTC connection works
        </a>.
      </p>
    </main>
  );
}
