import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MasterData } from '../entities/master-data.entity';
import { CreateMasterDataDto } from '../rest/master-dataDTO.entity';

/**
 * Service-Schicht für MasterData-Operationen.
 * @description Verwaltet die Geschäftslogik für die Interaktion mit der MasterData-Entität in der Datenbank.
 */
@Injectable()
export class MasterDataWriteService {
  constructor(
    @InjectRepository(MasterData)
    private readonly masterDataRepository: Repository<MasterData>,
  ) {}

  /**
   * Erstellt einen neuen MasterData-Datensatz.
   * @param createMasterDataDto Das Data Transfer Object, das die Daten für den neuen Datensatz enthält.
   * @returns Eine Promise, die den neu erstellten MasterData-Datensatz auflöst.
   */
  async create(createMasterDataDto: CreateMasterDataDto): Promise<MasterData> {
    const masterData = this.masterDataRepository.create(createMasterDataDto);
    return this.masterDataRepository.save(masterData);
  }
}
