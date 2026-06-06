// export default function Loading() {
//   return (
//     <div>
//       Loading products..
//     </div>
//   );
// }

export default function Loading() {
  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      {[...Array(6)].map((_, index) => (
        <div
          key={index}
          className="h-48 animate-pulse rounded bg-gray-200"
        />
      ))}
    </div>
  );
}