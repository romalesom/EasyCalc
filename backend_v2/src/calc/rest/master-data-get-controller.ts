import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard, Roles } from 'nestjs-keycloak-connect';
import { ReadMasterDataService } from '../service/master-data-read-service';
import { MasterDataDto } from '../rest/master-dataDTO.entity';

/**
 * Controller für die Leseoperationen von MasterData-Ressourcen.
 * @description Dieser Controller stellt Endpunkte zum Abrufen von Stammdaten bereit.
 */
@Controller('master-data')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('realm:admin')
export class MasterDataReadController {
  constructor(private readonly readMasterDataService: ReadMasterDataService) {}

  /**
   * Ruft alle MasterData-Datensätze ab.
   * @returns Eine Promise, die ein Array von MasterData-Datensätzen auflöst.
   */
  @Get()
  async findAll(): Promise<MasterDataDto[]> {
    const masterData = await this.readMasterDataService.findAll();
    return masterData.map(data => data as MasterDataDto);
  }

  /**
   * Sucht einen einzelnen MasterData-Datensatz anhand der UUID.
   * @param id Die UUID des zu suchenden Datensatzes.
   * @returns Eine Promise, die den gefundenen MasterData-Datensatz auflöst oder eine NotFoundException auslöst.
   */
  @Get(':id')
  async findOne(@Param('id') id: string): Promise<MasterDataDto> {
    const masterData = await this.readMasterDataService.findOne(id);
    return masterData as MasterDataDto;
  }
}
