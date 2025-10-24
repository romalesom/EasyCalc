import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MasterData } from '../entities/master-data.entity';

@Injectable()
export class ReadMasterDataService {
  constructor(
    @InjectRepository(MasterData)
    private readonly masterDataRepository: Repository<MasterData>,
  ) {}

  /**
   * Ruft alle MasterData-Datensätze ab.
   * @returns Eine Promise, die ein Array von MasterData-Datensätzen auflöst.
   */
  async findAll(): Promise<MasterData[]> {
    return this.masterDataRepository.find();
  }

  /**
   * Sucht einen einzelnen MasterData-Datensatz anhand der UUID.
   * @param id Die UUID des zu suchenden Datensatzes.
   * @returns Eine Promise, die den gefundenen MasterData-Datensatz auflöst oder eine NotFoundException auslöst.
   */
  async findOne(id: string): Promise<MasterData> {
    const masterData = await this.masterDataRepository.findOne({ where: { id } });
    if (!masterData) {
      throw new NotFoundException(`MasterData mit ID ${id} nicht gefunden.`);
    }
    return masterData;
  }
}