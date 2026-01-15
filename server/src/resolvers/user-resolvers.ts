import User from "../models/user";

export const resolvers = {
  Query: {
    users: async () => await User.find(),
    user: async (_: any, { id }: { id: string }) => await User.findById(id),
  },
  Mutation: {
    createUser: async (
      _: any,
      userInput: {
        user: {
          firstName: string;
          username: string;
          email: string;
          age?: number;
        };
      }
    ) => {
      const { firstName, username, email, age } = userInput.user;
      const user = new User({ firstName, username, email, age });
      return await user.save();
    },
    deleteUser: async (_: any, { id }: { id: string }) => {
      await User.findByIdAndDelete(id);
      return true;
    },
  },
};
