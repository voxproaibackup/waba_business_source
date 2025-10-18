// import React from "react";
// import { Divider } from "antd";
// import { Handle, Position } from "reactflow";

// const ConditionsAndHandles = ({ optionsType, options = [] }) => {
//   const optionCount = options.length;

//   return (
//     <>
//       {optionsType && optionCount > 0 && (
//         <>
//           <Divider className="my-2" />
//           <div className="text-xs text-gray-500">Conditions:</div>
//           <div className="flex flex-wrap gap-2 mt-1">
//             {options.map((condition, index) => (
//               <div
//                 key={index}
//                 className="text-xs px-2 py-1 bg-orange-100 rounded"
//               >
//                 {condition}
//               </div>
//             ))}
//           </div>
//         </>
//       )}

//       {optionCount > 0 ? (
//         options.map((_, index) => {
//           const left = `${((index + 1) / (optionCount + 1)) * 100}%`;
//           return (
//             <Handle
//               key={index}
//               type="source"
//               position={Position.Bottom}
//               id={`option-${index}`}
//               style={{
//                 background: "orange",
//                 width: "8px",
//                 height: "8px",
//                 left,
//               }}
//             />
//           );
//         })
//       ) : (
//         <Handle
//           type="source"
//           position={Position.Bottom}
//           style={{
//             background: "#f97316",
//             width: "10px",
//             height: "10px",
//             left: "50%",
//             transform: "translateX(-50%)",
//             borderRadius: "50%",
//             border: "2px solid white",
//             boxShadow: "0 0 0 2px #fed7aa",
//           }}
//         />
//       )}
//     </>
//   );
// };

// export default ConditionsAndHandles;
import React from "react";
import { Divider } from "antd";
import { Handle, Position } from "reactflow";

const ConditionsAndHandles = ({ optionsType, options = [] }) => {
  const optionCount = options.length;
  return (
    <>
      {/* Conditions Section */}
      {optionsType && optionCount > 0 && (
        <div className="mt-3 mb-4">
          <Divider className="my-3 border-gray-200" />

          {/* Options Grid */}
          <div className="grid grid-cols-1 gap-2">
            {options.map((condition, index) => (
              <div
                key={index}
                className="group relative flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 hover:from-orange-100 hover:to-orange-150"
              >
                {/* Condition Number Badge */}
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-orange-400 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-sm">
                    {index + 1}
                  </div>

                  {/* Condition Text */}
                  <span className="text-sm font-medium text-gray-800 leading-relaxed">
                    {condition}
                  </span>
                </div>

                {/* Connection Indicator */}
                <div className="flex-shrink-0 w-3 h-3 bg-orange-300 border-2 border-white rounded-full shadow-sm group-hover:bg-orange-400 transition-colors duration-200"></div>
              </div>
            ))}
          </div>
        </div>
      )}

      {optionCount > 0 ? (
        options.map((condition, index) => {
          const left = `${((index + 1) / (optionCount + 1)) * 100}%`;
          return (
            <Handle
              key={index}
              type="source"
              position={Position.Bottom}
              id={`option-${index}`}
              className="transition-all duration-200 hover:scale-125"
              style={{
                background: "linear-gradient(135deg, #fb923c, #f97316)",
                width: "12px",
                height: "12px",
                left,
                transform: "translateX(-50%)",
                borderRadius: "50%",
                border: "3px solid white",
                boxShadow:
                  "0 2px 8px rgba(249, 115, 22, 0.3), 0 0 0 2px #fed7aa",
                zIndex: 10,
              }}
            />
          );
        })
      ) : (
        <Handle
          type="source"
          position={Position.Bottom}
          id={`option-${111}`}
          className="transition-all duration-200 hover:scale-110"
          style={{
            background: "linear-gradient(135deg, #f97316, #ea580c)",
            width: "14px",
            height: "14px",
            left: "50%",
            transform: "translateX(-50%)",
            borderRadius: "50%",
            border: "3px solid white",
            boxShadow: "0 3px 12px rgba(249, 115, 22, 0.4), 0 0 0 3px #fed7aa",
            zIndex: 10,
          }}
        />
      )}
    </>
  );
};

export default ConditionsAndHandles;
