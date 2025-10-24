import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard, Roles } from 'nestjs-keycloak-connect';
import { MasterDataWriteService } from '../service/master-data-write-service';
import { CreateMasterDataDto } from '../rest/master-dataDTO.entity';
import { MasterData } from '../entities/master-data.entity';

/**
 * Controller für die Schreiboperationen von MasterData-Ressourcen.
 * @description Dieser Controller stellt Endpunkte zum Erstellen, Aktualisieren und Löschen von Stammdaten bereit.
 */
@Controller('master-data')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('realm:admin')
export class MasterDataWriteController {
  constructor(private readonly writeMasterDataService: MasterDataWriteService) {}

  /**
   * Erstellt einen neuen MasterData-Datensatz.
   * @param createMasterDataDto Die Daten für den neuen Datensatz.
   * @returns Der neu erstellte MasterData-Datensatz.
   */
  @Post()
  async create(@Body() createMasterDataDto: CreateMasterDataDto): Promise<MasterData> {
    return this.writeMasterDataService.create(createMasterDataDto);
  }
}
