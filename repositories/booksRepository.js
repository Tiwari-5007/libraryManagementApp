import * as baseRepo from "./baseRepository.js";
const TABLE_NAME = "books";

export const createBook    = (data)      => baseRepo.create(TABLE_NAME, data);
export const getBooksByFil = (filter)    => baseRepo.findByFilter(TABLE_NAME, filter);
export const getAllBooks   = ()          => baseRepo.findByFilter(TABLE_NAME, {});
export const updateBook    = (id, data)  => baseRepo.update(TABLE_NAME, id, data);
export const deleteBook    = (id)        => baseRepo.remove(TABLE_NAME, id);