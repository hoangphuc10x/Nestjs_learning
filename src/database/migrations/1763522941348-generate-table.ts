import { MigrationInterface, QueryRunner } from "typeorm";

export class GenerateTable1763522941348 implements MigrationInterface {
    name = 'GenerateTable1763522941348'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`roles\` (\`id\` varchar(36) NOT NULL, \`roleName\` varchar(255) NOT NULL, UNIQUE INDEX \`IDX_992f24b9d80eb1312440ca577f\` (\`roleName\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`departments\` (\`id\` int NOT NULL AUTO_INCREMENT, \`departmentName\` varchar(255) NOT NULL, \`status\` varchar(255) NULL, UNIQUE INDEX \`IDX_41def4fb60a590afb4ed7c77b0\` (\`departmentName\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`user_department\` (\`id\` int NOT NULL AUTO_INCREMENT, \`status\` varchar(255) NOT NULL DEFAULT 'active', \`assignedAt\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`user_id\` varchar(36) NULL, \`department_id\` int NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`users\` (\`userid\` varchar(36) NOT NULL, \`username\` varchar(255) NOT NULL, \`phone\` varchar(255) NOT NULL, \`email\` varchar(255) NOT NULL, \`password\` varchar(255) NOT NULL, \`avatarUrl\` varchar(255) NULL, \`refreshToken\` varchar(255) NULL, \`role_id\` varchar(36) NULL, PRIMARY KEY (\`userid\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`tasks\` (\`id\` int NOT NULL AUTO_INCREMENT, \`title\` varchar(255) NOT NULL, \`description\` varchar(255) NULL, \`status\` varchar(255) NULL, \`dueDate\` timestamp NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`fileUrl\` varchar(255) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`refresh_tokens\` (\`id\` varchar(36) NOT NULL, \`token\` varchar(255) NOT NULL, \`expiresAt\` datetime NOT NULL, \`userUserid\` varchar(36) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`audit_logs\` (\`id\` int NOT NULL AUTO_INCREMENT, \`userId\` varchar(255) NULL, \`username\` varchar(255) NULL, \`action\` enum ('LOGIN', 'LOGOUT', 'REGISTER', 'CREATE', 'READ', 'UPDATE', 'DELETE') NOT NULL, \`entityName\` varchar(255) NULL, \`entityId\` varchar(255) NULL, \`ipAddress\` varchar(255) NULL, \`timestamp\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`user_department\` ADD CONSTRAINT \`FK_92bb51ffd463f2dfba95539e10d\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`userid\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`user_department\` ADD CONSTRAINT \`FK_7044b4fcd0d40c6f11ed27a0b70\` FOREIGN KEY (\`department_id\`) REFERENCES \`departments\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD CONSTRAINT \`FK_a2cecd1a3531c0b041e29ba46e1\` FOREIGN KEY (\`role_id\`) REFERENCES \`roles\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`refresh_tokens\` ADD CONSTRAINT \`FK_db26726595e6ed93b1aa9e5e4ae\` FOREIGN KEY (\`userUserid\`) REFERENCES \`users\`(\`userid\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`refresh_tokens\` DROP FOREIGN KEY \`FK_db26726595e6ed93b1aa9e5e4ae\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP FOREIGN KEY \`FK_a2cecd1a3531c0b041e29ba46e1\``);
        await queryRunner.query(`ALTER TABLE \`user_department\` DROP FOREIGN KEY \`FK_7044b4fcd0d40c6f11ed27a0b70\``);
        await queryRunner.query(`ALTER TABLE \`user_department\` DROP FOREIGN KEY \`FK_92bb51ffd463f2dfba95539e10d\``);
        await queryRunner.query(`DROP TABLE \`audit_logs\``);
        await queryRunner.query(`DROP TABLE \`refresh_tokens\``);
        await queryRunner.query(`DROP TABLE \`tasks\``);
        await queryRunner.query(`DROP TABLE \`users\``);
        await queryRunner.query(`DROP TABLE \`user_department\``);
        await queryRunner.query(`DROP INDEX \`IDX_41def4fb60a590afb4ed7c77b0\` ON \`departments\``);
        await queryRunner.query(`DROP TABLE \`departments\``);
        await queryRunner.query(`DROP INDEX \`IDX_992f24b9d80eb1312440ca577f\` ON \`roles\``);
        await queryRunner.query(`DROP TABLE \`roles\``);
    }

}
