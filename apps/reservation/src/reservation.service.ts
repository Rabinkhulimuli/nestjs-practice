import { Injectable } from '@nestjs/common';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { UpdateReservationDto } from './dto/update-reservation.dto';
import { ReservationRepository } from './reservation.repository';
import { Types } from 'mongoose';

@Injectable()
export class ReservationService {
  constructor(private readonly reservationRepository: ReservationRepository) {}


  create(createReservationDto: CreateReservationDto) {
    return this.reservationRepository.create({
      ...createReservationDto,
      timestamp: new Date(),
      userId: 'ds',
    });
  }

  findAll() {
    return this.reservationRepository.find({});
  }

  findOne(_id: Types.ObjectId) {
    return this.reservationRepository.findOne(_id);
  }

  update(id: number, updateReservationDto: UpdateReservationDto) {
    return `This action updates a #${id} reservation`;
  }

  remove(id: number) {
    return `This action removes a #${id} reservation`;
  }
}
