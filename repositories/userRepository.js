import * as baseRepo from "./baseRepository.js";
const TABLE_NAME = "users";

export const createUser   = (data)      => baseRepo.create(TABLE_NAME, data);
export const getUserByFil = (filter)    => baseRepo.findByFilter(TABLE_NAME, filter);
export const getAllUsers  = ()          => baseRepo.findByFilter(TABLE_NAME, {});
export const updateUser   = (id, data)  => baseRepo.update(TABLE_NAME, id, data);
export const deleteUser   = (id)        => baseRepo.remove(TABLE_NAME, id);