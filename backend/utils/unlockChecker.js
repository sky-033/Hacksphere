import Memory from "../models/Memory.js";

export const checkDateUnlocks = async () => {
  try {
    const now = new Date();

    await Memory.updateMany(
      {
        unlockType: "date",
        unlockDate: { $lte: now },
        isUnlocked: false,
      },
      {
        $set: { isUnlocked: true },
      }
    );
  } catch (error) {
    console.error("Error in checkDateUnlocks:", error.message);
  }
};
