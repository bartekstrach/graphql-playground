import User from "../models/user";

export const resolvers = {
  Query: {
    users: async () => await User.find(),
    user: async (_: any, { id }: { id: string }) => await User.findById(id),
  },
  Mutation: {
    createUser: async (
      _: any,
      { name, email }: { name: string; email: string }
    ) => {
      const user = new User({ name, email });
      return await user.save();
    },
    deleteUser: async (_: any, { id }: { id: string }) => {
      await User.findByIdAndDelete(id);
      return true;
    },
  },
};
