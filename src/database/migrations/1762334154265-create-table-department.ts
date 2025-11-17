import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateTableDepartment1762334154265 implements MigrationInterface {
  name = 'CreateTableDepartment1762334154265';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`departments\` (\`id\` int NOT NULL AUTO_INCREMENT, \`departmentName\` varchar(255) NOT NULL, \`status\` varchar(255) NULL, UNIQUE INDEX \`IDX_41def4fb60a590afb4ed7c77b0\` (\`departmentName\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`user_department\` (\`id\` int NOT NULL AUTO_INCREMENT, \`status\` varchar(255) NOT NULL DEFAULT 'active', \`assignedAt\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`userUserid\` varchar(36) NULL, \`departmentId\` int NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_department\` ADD CONSTRAINT \`FK_b661ac3abd13e782bf8704899ab\` FOREIGN KEY (\`userUserid\`) REFERENCES \`users\`(\`userid\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_department\` ADD CONSTRAINT \`FK_2ed07e4ed964953c7799206cf64\` FOREIGN KEY (\`departmentId\`) REFERENCES \`departments\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`user_department\` DROP FOREIGN KEY \`FK_2ed07e4ed964953c7799206cf64\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_department\` DROP FOREIGN KEY \`FK_b661ac3abd13e782bf8704899ab\``,
    );
    await queryRunner.query(`DROP TABLE \`user_department\``);
    await queryRunner.query(`DROP INDEX \`IDX_41def4fb60a590afb4ed7c77b0\` ON \`departments\``);
    await queryRunner.query(`DROP TABLE \`departments\``);
  }
}
