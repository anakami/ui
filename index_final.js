/**
 * Utilitários para operações matemáticas em 3D
 */
class VectorMath {
  static equal(a, b) {
    return a.x === b.x && a.y === b.y && a.z === b.z;
  }

  static add(a, b) {
    return { x: a.x + (b.x ?? 0), y: a.y + (b.y ?? 0), z: a.z + (b.z ?? 0) };
  }

  static subtract(a, b) {
    return { x: a.x - (b.x ?? 0), y: a.y - (b.y ?? 0), z: a.z - (b.z ?? 0) };
  }

  static scale(v, factor) {
    return { x: v.x * factor, y: v.y * factor, z: v.z * factor };
  }

  static dot(a, b) {
    return a.x * b.x + a.y * b.y + a.z * b.z;
  }

  static cross(a, b) {
    return {
      x: a.y * b.z - a.z * b.y,
      y: a.z * b.x - a.x * b.z,
      z: a.x * b.y - a.y * b.x,
    };
  }

  static magnitude(v) {
    return Math.sqrt(v.x ** 2 + v.y ** 2 + v.z ** 2);
  }

  static distance(a, b) {
    return this.magnitude(this.subtract(a, b));
  }

  static normalize(v) {
    const mag = this.magnitude(v);
    return { x: v.x / mag, y: v.y / mag, z: v.z / mag };
  }

  static floor(v) {
    return { x: Math.floor(v.x), y: Math.floor(v.y), z: Math.floor(v.z) };
  }

  static lerp(a, b, t) {
    return {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      z: a.z + (b.z - a.z) * t,
    };
  }

  static rotateX(v, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return { x: v.x, y: v.y * cos - v.z * sin, z: v.z * cos + v.y * sin };
  }

  static rotateY(v, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return { x: v.x * cos + v.z * sin, y: v.y, z: v.z * cos - v.x * sin };
  }

  static rotateZ(v, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return { x: v.x * cos - v.y * sin, y: v.y * cos + v.x * sin, z: v.z };
  }
}
class InventoryUtils {
  /**
   * Diminui a quantidade de um item na mão do jogador (ex: ao consumir)
   */
  static decrementStack(player) {
    if (player.getGameMode() === "creative") return;
    const equippable = player.getComponent("minecraft:equippable");
    if (equippable) {
      const slot = equippable.getEquipmentSlot("Mainhand");
      if (slot.hasItem()) {
        if (slot.amount > 1) slot.amount--;
        else slot.setItem(undefined);
      }
    }
  }

  /**
   * Aplica dano a um item de equipamento
   */
  static damageItem(player, amount) {
    const equippable = player.getComponent("minecraft:equippable");
    const item = equippable?.getEquipmentSlot("Mainhand");
    if (!item) return false;

    const durability = item.getComponent("minecraft:durability");
    if (durability) {
      durability.damage = Math.min(
        durability.damage + amount,
        durability.maxDurability,
      );
      if (durability.damage >= durability.maxDurability) {
        player.playSound("random.break");
        equippable.setEquipment("Mainhand", undefined);
      } else {
        equippable.setEquipment("Mainhand", item);
      }
      return true;
    }
    return false;
  }
}

class ChatUtils {
  /**
   * Envia uma sequência de mensagens com intervalo (delay)
   */
  static async sendSequence(player, messages, options) {
    const { delayBetweenMessages, popSound } = options;
    for (const msg of messages) {
      player.sendMessage(msg);
      if (popSound) player.playSound(popSound);
      if (delayBetweenMessages) {
        // Aguarda o tempo definido (ticks)
        await new Promise((resolve) =>
          system.runTimeout(resolve, delayBetweenMessages),
        );
      }
    }
  }
}
const Biomes = {
  BambooJungle: "minecraft:bamboo_jungle",
  CherryGrove: "minecraft:cherry_grove",
  DeepFrozenOcean: "minecraft:deep_frozen_ocean",
  Desert: "minecraft:desert",
  // ... abreviado por brevidade, mas segue o padrão de mapear IDs do Minecraft
};

const Blocks = {
  AcaciaButton: "minecraft:acacia_button",
  AcaciaDoor: "minecraft:acacia_door",
  AncientDebris: "minecraft:ancient_debris",
  // ... mapeia os nomes das propriedades para as strings de ID do jogo
};
kM["BambooButton"] = "minecraft:bamboo_button";
kM["BambooDoor"] = "minecraft:bamboo_door";
kM["BambooFence"] = "minecraft:bamboo_fence";
kM["BambooFenceGate"] = "minecraft:bamboo_fence_gate";
kM["BambooHangingSign"] = "minecraft:bamboo_hanging_sign";
kM["BambooMosaic"] = "minecraft:bamboo_mosaic";
kM["BambooMosaicSlab"] = "minecraft:bamboo_mosaic_slab";
kM["BambooMosaicStairs"] = "minecraft:bamboo_mosaic_stairs";
kM["BambooPlanks"] = "minecraft:bamboo_planks";
kM["BambooPressurePlate"] = "minecraft:bamboo_pressure_plate";
kM["BambooRaft"] = "minecraft:bamboo_raft";
kM["BambooSign"] = "minecraft:bamboo_sign";
kM["BambooSlab"] = "minecraft:bamboo_slab";
kM["BambooStairs"] = "minecraft:bamboo_stairs";
kM["BambooTrapdoor"] = "minecraft:bamboo_trapdoor";
kM["Barrel"] = "minecraft:barrel";
kM["Basalt"] = "minecraft:basalt";
kM["Beacon"] = "minecraft:beacon";
kM["Bedrock"] = "minecraft:bedrock";
kM["BeeNest"] = "minecraft:bee_nest";
kM["Beehive"] = "minecraft:beehive";
kM["Beetroot"] = "minecraft:beetroot";
kM["BeetrootSeeds"] = "minecraft:beetroot_seeds";
kM["BirchBoat"] = "minecraft:birch_boat";
kM["BirchDoor"] = "minecraft:birch_door";
kM["BirchHangingSign"] = "minecraft:birch_hanging_sign";
kM["BirchPlanks"] = "minecraft:birch_planks";
kM["BirchPressurePlate"] = "minecraft:birch_pressure_plate";
kM["BirchSapling"] = "minecraft:birch_sapling";
kM["BirchShelf"] = "minecraft:birch_shelf";
kM["BlackConcretePowder"] = "minecraft:black_concrete_powder";
kM["BlackHarness"] = "minecraft:black_harness";
kM["BlackStainedGlass"] = "minecraft:black_stained_glass";
kM["Blackstone"] = "minecraft:blackstone";
kM["BlackstoneStairs"] = "minecraft:blackstone_stairs";
kM["BladePotterySherd"] = "minecraft:blade_pottery_sherd";
kM["BlazePowder"] = "minecraft:blaze_powder";
kM["BlueEgg"] = "minecraft:blue_egg";
kM["BlueShulkerBox"] = "minecraft:blue_shulker_box";
kM["BlueStainedGlass"] = "minecraft:blue_stained_glass";
kM["BlueWool"] = "minecraft:blue_wool";
kM["BoggedSpawnEgg"] = "minecraft:bogged_spawn_egg";
kM["BoneBlock"] = "minecraft:bone_block";
kM["BoneMeal"] = "minecraft:bone_meal";
kM["Bowl"] = "minecraft:bowl";
kM["BrainCoral"] = "minecraft:brain_coral";
kM["BrainCoralBlock"] = "minecraft:brain_coral_block";
kM["BrewerPotterySherd"] = "minecraft:brewer_pottery_sherd";
kM["BrickBlock"] = "minecraft:brick_block";
kM["BrickSlab"] = "minecraft:brick_slab";
kM["BrownBundle"] = "minecraft:brown_bundle";
kM["BrownCandle"] = "minecraft:brown_candle";
kM["BrownCarpet"] = "minecraft:brown_carpet";
kM["BrownConcretePowder"] = "minecraft:brown_concrete_powder";
kM["BrownDye"] = "minecraft:brown_dye";
kM["BrownMushroom"] = "minecraft:brown_mushroom";
kM["BrownStainedGlass"] = "minecraft:brown_stained_glass";
kM["BrownStainedGlassPane"] = "minecraft:brown_stained_glass_pane";
kM["BrownTerracotta"] = "minecraft:brown_terracotta";
kM["BubbleCoral"] = "minecraft:bubble_coral";
kM["Bucket"] = "minecraft:bucket";
kM["BuddingAmethyst"] = "minecraft:budding_amethyst";
kM["Bush"] = "minecraft:bush";
kM["CactusFlower"] = "minecraft:cactus_flower";
kM["Cake"] = "minecraft:cake";
kM["CamelHuskSpawnEgg"] = "minecraft:camel_husk_spawn_egg";
kM["CarrotOnAStick"] = "minecraft:carrot_on_a_stick";
kM["CarvedPumpkin"] = "minecraft:carved_pumpkin";
kM["ChainmailChestplate"] = "minecraft:chainmail_chestplate";
kM["Charcoal"] = "minecraft:charcoal";
kM["CherryBoat"] = "minecraft:cherry_boat";
kM["CherryButton"] = "minecraft:cherry_button";
kM["CherryLeaves"] = "minecraft:cherry_leaves";
kM["CherryLog"] = "minecraft:cherry_log";
kM["CherryPressurePlate"] = "minecraft:cherry_pressure_plate";
kM["CherryShelf"] = "minecraft:cherry_shelf";
kM["CherryTrapdoor"] = "minecraft:cherry_trapdoor";
kM["Chest"] = "minecraft:chest";
kM["Chicken"] = "minecraft:chicken";
kM["ChickenSpawnEgg"] = "minecraft:chicken_spawn_egg";
kM["ChiseledCopper"] = "minecraft:chiseled_copper";
kM["ChiseledDeepslate"] = "minecraft:chiseled_deepslate";
kM["ChiseledPolishedBlackstone"] = "minecraft:chiseled_polished_blackstone";
kM["ChiseledQuartzBlock"] = "minecraft:chiseled_quartz_block";
kM["ChiseledRedSandstone"] = "minecraft:chiseled_red_sandstone";
kM["ChiseledSandstone"] = "minecraft:chiseled_sandstone";
kM["ChiseledStoneBricks"] = "minecraft:chiseled_stone_bricks";
kM["ChorusFruit"] = "minecraft:chorus_fruit";
kM["ChorusPlant"] = "minecraft:chorus_plant";
kM["Clay"] = "minecraft:clay";
kM["ClosedEyeblossom"] = "minecraft:closed_eyeblossom";
kM["Coal"] = "minecraft:coal";
kM["CoarseDirt"] = "minecraft:coarse_dirt";
kM["CobbledDeepslateSlab"] = "minecraft:cobbled_deepslate_slab";
kM["Cobblestone"] = "minecraft:cobblestone";
kM["CobblestoneWall"] = "minecraft:cobblestone_wall";
kM["CodBucket"] = "minecraft:cod_bucket";
kM["Compass"] = "minecraft:compass";
kM["CookedBeef"] = "minecraft:cooked_beef";
kM["CookedChicken"] = "minecraft:cooked_chicken";
kM["CookedSalmon"] = "minecraft:cooked_salmon";
kM["CopperBars"] = "minecraft:copper_bars";
kM["CopperBlock"] = "minecraft:copper_block";
kM["CopperChest"] = "minecraft:copper_chest";
kM["CopperDoor"] = "minecraft:copper_door";
kM["CopperHoe"] = "minecraft:copper_hoe";
kM["CopperIngot"] = "minecraft:copper_ingot";
kM["CopperLantern"] = "minecraft:copper_lantern";
kM["CopperOre"] = "minecraft:copper_ore";
kM["CopperSpear"] = "minecraft:copper_spear";
kM["CowSpawnEgg"] = "minecraft:cow_spawn_egg";
kM["CrackedDeepslateBricks"] = "minecraft:cracked_deepslate_bricks";
kM["Crafter"] = "minecraft:crafter";
kM["CreeperBannerPattern"] = "minecraft:creeper_banner_pattern";
kM["CreeperHead"] = "minecraft:creeper_head";
kM["CrimsonDoor"] = "minecraft:crimson_door";
kM["CrimsonFenceGate"] = "minecraft:crimson_fence_gate";
kM["CrimsonFungus"] = "minecraft:crimson_fungus";
kM["CrimsonHangingSign"] = "minecraft:crimson_hanging_sign";
kM["CrimsonPlanks"] = "minecraft:crimson_planks";
kM["CrimsonPressurePlate"] = "minecraft:crimson_pressure_plate";
kM["CrimsonRoots"] = "minecraft:crimson_roots";
kM["CrimsonSlab"] = "minecraft:crimson_slab";
kM["CrimsonStem"] = "minecraft:crimson_stem";
kM["CrimsonTrapdoor"] = "minecraft:crimson_trapdoor";
kM["CryingObsidian"] = "minecraft:crying_obsidian";
kM["CutCopper"] = "minecraft:cut_copper";
kM["CutRedSandstone"] = "minecraft:cut_red_sandstone";
kM["CyanCarpet"] = "minecraft:cyan_carpet";
kM["CyanGlazedTerracotta"] = "minecraft:cyan_glazed_terracotta";
kM["CyanStainedGlassPane"] = "minecraft:cyan_stained_glass_pane";
kM["CyanWool"] = "minecraft:cyan_wool";
kM["DarkOakBoat"] = "minecraft:dark_oak_boat";
kM["DarkOakButton"] = "minecraft:dark_oak_button";
kM["DarkOakDoor"] = "minecraft:dark_oak_door";
kM["DarkOakFence"] = "minecraft:dark_oak_fence";
kM["DarkOakLeaves"] = "minecraft:dark_oak_leaves";
kM["DarkOakLog"] = "minecraft:dark_oak_log";
kM["DarkOakPressurePlate"] = "minecraft:dark_oak_pressure_plate";
kM["DarkOakSapling"] = "minecraft:dark_oak_sapling";
kM["DarkOakSign"] = "minecraft:dark_oak_sign";
kM["DarkOakSlab"] = "minecraft:dark_oak_slab";
kM["DarkPrismarineSlab"] = "minecraft:dark_prismarine_slab";
kM["DeadBrainCoralBlock"] = "minecraft:dead_brain_coral_block";
kM["DeadBubbleCoral"] = "minecraft:dead_bubble_coral";
kM["DeadFireCoral"] = "minecraft:dead_fire_coral";
kM["DeadFireCoralFan"] = "minecraft:dead_fire_coral_fan";
kM["DeadHornCoral"] = "minecraft:dead_horn_coral";
kM["DeadHornCoralBlock"] = "minecraft:dead_horn_coral_block";
kM["DeadTubeCoral"] = "minecraft:dead_tube_coral";
kM["Deadbush"] = "minecraft:deadbush";
kM["DeepslateBrickSlab"] = "minecraft:deepslate_brick_slab";
kM["DeepslateBrickStairs"] = "minecraft:deepslate_brick_stairs";
kM["DeepslateBrickWall"] = "minecraft:deepslate_brick_wall";
kM["DeepslateEmeraldOre"] = "minecraft:deepslate_emerald_ore";
kM["DeepslateGoldOre"] = "minecraft:deepslate_gold_ore";
kM["DeepslateLapisOre"] = "minecraft:deepslate_lapis_ore";
kM["DeepslateRedstoneOre"] = "minecraft:deepslate_redstone_ore";
kM["DeepslateTileStairs"] = "minecraft:deepslate_tile_stairs";
kM["DeepslateTiles"] = "minecraft:deepslate_tiles";
kM["Diamond"] = "minecraft:diamond";
kM["DiamondBlock"] = "minecraft:diamond_block";
kM["DiamondBoots"] = "minecraft:diamond_boots";
kM["DiamondChestplate"] = "minecraft:diamond_chestplate";
kM["DiamondHorseArmor"] = "minecraft:diamond_horse_armor";
kM["DiamondSword"] = "minecraft:diamond_sword";
kM["Diorite"] = "minecraft:diorite";
kM["DioriteSlab"] = "minecraft:diorite_slab";
kM["DioriteWall"] = "minecraft:diorite_wall";
kM["Dirt"] = "minecraft:dirt";
kM["DonkeySpawnEgg"] = "minecraft:donkey_spawn_egg";
kM["DragonHead"] = "minecraft:dragon_head";
kM["DriedKelpBlock"] = "minecraft:dried_kelp_block";
kM["EchoShard"] = "minecraft:echo_shard";
kM["Egg"] = "minecraft:egg";
kM["ElderGuardianSpawnEgg"] = "minecraft:elder_guardian_spawn_egg";
kM["Elytra"] = "minecraft:elytra";
kM["EmptyMap"] = "minecraft:empty_map";
kM["EnchantedBook"] = "minecraft:enchanted_book";
kM["EndBrickStairs"] = "minecraft:end_brick_stairs";
kM["EndBricks"] = "minecraft:end_bricks";
kM["EnderEye"] = "minecraft:ender_eye";
kM["EnderPearl"] = "minecraft:ender_pearl";
kM["EndermanSpawnEgg"] = "minecraft:enderman_spawn_egg";
kM["EndermiteSpawnEgg"] = "minecraft:endermite_spawn_egg";
kM["ExposedCopperBars"] = "minecraft:exposed_copper_bars";
kM["ExposedCopperBulb"] = "minecraft:exposed_copper_bulb";
kM["ExposedCopperChest"] = "minecraft:exposed_copper_chest";
kM["EyeArmorTrimSmithingTemplate"] =
  "minecraft:eye_armor_trim_smithing_template";
kM["Farmland"] = "minecraft:farmland";
kM["FieldMasonedBannerPattern"] = "minecraft:field_masoned_banner_pattern";
kM["FireflyBush"] = "minecraft:firefly_bush";
kM["FireworkRocket"] = "minecraft:firework_rocket";
kM["FireworkStar"] = "minecraft:firework_star";
kM["FishingRod"] = "minecraft:fishing_rod";
kM["FletchingTable"] = "minecraft:fletching_table";
kM["Flint"] = "minecraft:flint";
kM["FlowerBannerPattern"] = "minecraft:flower_banner_pattern";
kM["FlowerPot"] = "minecraft:flower_pot";
kM["FloweringAzalea"] = "minecraft:flowering_azalea";
kM["FoxSpawnEgg"] = "minecraft:fox_spawn_egg";
kM["FrogSpawn"] = "minecraft:frog_spawn";
kM["FrogSpawnEgg"] = "minecraft:frog_spawn_egg";
kM["FrostedIce"] = "minecraft:frosted_ice";
kM["GhastTear"] = "minecraft:ghast_tear";
kM["GlowInkSac"] = "minecraft:glow_ink_sac";
kM["GlowLichen"] = "minecraft:glow_lichen";
kM["GoatHorn"] = "minecraft:goat_horn";
kM["GoldBlock"] = "minecraft:gold_block";
kM["GoldIngot"] = "minecraft:gold_ingot";
kM["GoldOre"] = "minecraft:gold_ore";
kM["GoldenHoe"] = "minecraft:golden_hoe";
kM["Granite"] = "minecraft:granite";
kM["GraniteStairs"] = "minecraft:granite_stairs";
kM["GrassBlock"] = "minecraft:grass_block";
kM["Gravel"] = "minecraft:gravel";
kM["GrayBundle"] = "minecraft:gray_bundle";
kM["GrayCandle"] = "minecraft:gray_candle";
kM["GrayCarpet"] = "minecraft:gray_carpet";
kM["GrayShulkerBox"] = "minecraft:gray_shulker_box";
kM["GrayTerracotta"] = "minecraft:gray_terracotta";
kM["GreenBundle"] = "minecraft:green_bundle";
kM["GreenCandle"] = "minecraft:green_candle";

function bb(kM) {
  const nN = lI;
  return !!kM[nN(0x422)][nN(0x188d)]()[nN(0x53a)];
}
function bc(kM) {
  const nO = lI;
  let kN = kM["permutation"][nO(0x188d)]()[
      nO(0xe74)
    ]
      ? kM["below"]()
      : kM[nO(0x1631)](),
    kO = bb(kM),
    kQ = kO ? nO(0xc78) : nO(0x7e9);
  kN &&
    (kN[nO(0x1689)](
      kN[nO(0x422)]["withState"](
        "solariscore:open_bit",
        !kO,
      ),
    ),
    kM[nO(0x1689)](
      kM[nO(0x422)]["withState"](nO(0x53a), !kO),
    ),
    kM[nO(0x102a)][nO(0x16c)](kQ, kM[nO(0x430)]));
}
var bf = class {
    constructor() {
      const nP = lI;
      ((this[nP(0x15b5)] = this[nP(0x15b5)]["bind"](this)),
        (this[
          "onPlayerInteract"
        ] = this[nP(0x2f1)]["bind"](this)),
        (this[nP(0x251)] = this[nP(0x251)][nP(0x12ab)](this)));
    }
    [lI(0x15b5)](kM) {
      const nQ = lI;
      let { block: kN, permutationToPlace: kO } = kM,
        kQ = kO[nQ(0x188d)](),
        kR = kQ[nQ(0xdec)],
        kS = kN[nQ(0xb93)](),
        kT = kN[nQ(0x1228)](),
        kV = kN[nQ(0xb9f)](),
        kW = kN[nQ(0xba7)](),
        kY = (l1, l2) => ({
          "left": [
            !l1?.["isAir"],
            !l1?.[nQ(0x1631)]()?.[nQ(0x5b0)],
          ][nQ(0xc5e)](Boolean)[nQ(0x6e9)],
          "right": [
            !l2?.["isAir"],
            !l2?.["above"]()?.[nQ(0x5b0)],
          ][nQ(0xc5e)](Boolean)[nQ(0x6e9)],
        }),
        kZ,
        l0;
      switch (kR) {
        case nQ(0x1228):
          ((kZ = kS), (l0 = kW));
          break;
        case nQ(0xb93):
          ((kZ = kV), (l0 = kT));
          break;
        case nQ(0xb9f):
          ((kZ = kW), (l0 = kS));
          break;
        case "west":
          ((kZ = kT), (l0 = kV));
          break;
      }
      if (kZ && l0) {
        let { left: l1, right: l2 } = kY(kZ, l0);
        (l1 > l2 || l0?.[nQ(0x1350)] === kO["type"]["id"]) &&
          (kQ[nQ(0x11e7)] = !0x0);
      }
      kM[nQ(0x5e2)] = ag[nQ(0x8cd)](kO["type"]["id"], kQ);
    }
    [lI(0x251)]({ block: kM, powerLevel: kN }) {
      let kO = bb(kM);
      ((kN && !kO) || (!kN && kO)) && bc(kM);
    }
    [lI(0x2f1)]({ block: kM }) {
      bc(kM);
    }
  },
  bg = 0x1 / 0x3,
  bh = 0x1 / 0x64;
function bj(kM, kN) {
  const nR = lI;
  let { hatch_only_at_night: kO, nest_block: kQ } = kN;
  if (kQ && kM[nR(0x12e9)]()?.[nR(0x1350)] !== kQ) return !0x1;
  if (kO) {
    let kR = am[nR(0x1641)]();
    if (kR >= 0x5460 && kR <= 0x5816) return !0x0;
  }
  return Math["random"]() < 0.002;
}
function bk(kM, kN) {
  const nS = lI;
  if (kN["sensitive"]) {
    let { permutation: kO } = kM,
      kQ = kM[nS(0x638)](),
      kR = Number(kO["getState"](nS(0xceb)));
    if (kR <= 0x0) {
      kM[nS(0x102a)][nS(0x1261)](
        nS(0x73f) +
          kQ["x"] +
          " " +
          kQ["y"] +
          " " +
          kQ["z"] +
          nS(0x165c),
      );
      return;
    }
    let kS = kO["withState"](
      "solariscore:egg_count",
      kR - 0x1,
    );
    (kM[nS(0x1689)](kS),
      kM["dimension"][nS(0x16c)](
        kN["break_sound"] ?? nS(0x6f7),
        kQ,
      ));
  }
}
var bp = class {
    constructor() {
      const nT = lI;
      ((this[nT(0x15b5)] = this[nT(0x15b5)][nT(0x12ab)](this)),
        (this[nT(0x13fd)] = this[nT(0x13fd)][nT(0x12ab)](this)),
        (this[nT(0xaaa)] =
          this["onPlayerBreak"][
            nT(0x12ab)
          ](this)),
        (this[nT(0x2f1)] = this[nT(0x2f1)][nT(0x12ab)](this)),
        (this[nT(0xf77)] = this[nT(0xf77)]["bind"](this)),
        (this[nT(0xa8a)] = this[nT(0xa8a)][nT(0x12ab)](this)));
    }
    [lI(0x15b5)]({ block: kM, player: kN }, { params: kO }) {
      const nU = lI;
      if (kN) {
        let { nest_block: kQ } = kO;
        if (kM[nU(0x12e9)]()?.[nU(0x1350)] === kQ) {
          let kR = kM[nU(0x638)]();
          ak["run"](() =>
            kM[nU(0x102a)][nU(0xf02)](
              "minecraft:crop_growth_emitter",
              kR,
            ),
          );
        }
      }
    }
    [lI(0x13fd)]({ block: kM, entity: kN }, { params: kO }) {
      const nV = lI;
      if (kN) {
        let kQ = kO;
        !kQ[
          "ignored_entities"
        ]?.[nV(0x608)](kN?.[nV(0x1350)]) &&
          Math[nV(0xa6b)]() < bg &&
          bk(kM, kQ);
      }
    }
    [lI(0xaaa)]({ block: kM, brokenBlockPermutation: kN, player: kO }) {
      const nW = lI;
      if (kO && kO[nW(0x5c7)]() === aj[nW(0x1d6)]) {
        let kQ = kM["center"](),
          kR = Number(
            kN[nW(0x8f6)](
              "solariscore:egg_count",
            ),
          ),
          kS = aM[nW(0xa2f)](kO, ah["Mainhand"]),
          kT = [];
        for (let kV = 0x0; kV < kR; kV++) {
          let kW = am[
            "getLootTableManager"
          ]()[nW(0x190f)](kN, kS);
          kW && kT[nW(0xfef)](...kW);
        }
        for (let kY of kT) kM[nW(0x102a)][nW(0xb14)](kY, kQ);
      }
    }
    ["onPlayerInteract"](
      { block: kM, dimension: kN, player: kO },
      { params: kQ },
    ) {
      const nX = lI;
      if (
        kO &&
        aM["getEquippedItem"](
          kO,
          ah[nX(0x74a)],
        )?.[nX(0x1350)] === kM["typeId"]
      ) {
        let { add_egg_sound: kR, max_eggs_per_block: kS } = kQ,
          { permutation: kT } = kM,
          kV = Number(
            kT[nX(0x8f6)](
              "solariscore:egg_count",
            ),
          );
        if (++kV >= (kS ?? 0x1)) return;
        let kW = kT["withState"](nX(0xceb), kV),
          kY = kM["center"]();
        (kM[nX(0x1689)](kW),
          kN[nX(0x16c)](kR ?? nX(0x6f7), kY),
          aP[nX(0x12cf)](kO));
      }
    }
    [lI(0xf77)]({ block: kM, dimension: kN }, { params: kO }) {
      const nY = lI;
      let kQ = kO,
        { crack_sound: kR, drop_sound: kS, entity_id: kT } = kQ;
      if (bj(kM, kQ)) {
        let { permutation: kV } = kM,
          kW = kM[nY(0x638)](),
          kY = String(kV[nY(0x8f6)](nY(0x87d)));
        if (kY === "max_cracked") {
          let l0 = Number(kV[nY(0x8f6)](nY(0xceb)));
          (kN["playSound"](kS ?? "", kW),
            kN[nY(0x1261)](
              nY(0x73f) +
                kW["x"] +
                " " +
                kW["y"] +
                " " +
                kW["z"] +
                " air [] destroy",
            ));
          for (let l1 = 0x0; l1 <= l0; l1++)
            kN["spawnEntity"](kT, kW);
          return;
        }
        let kZ = kV[nY(0x617)](
          "solariscore:cracked_state",
          kY === nY(0x74f) ? nY(0x114a) : nY(0x116a),
        );
        (kM[nY(0x1689)](kZ), kN[nY(0x16c)](kR ?? "", kW));
      }
    }
    ["onStepOn"](
      { block: kM, entity: kN },
      { params: kO },
    ) {
      const nZ = lI;
      if (kN) {
        let kQ = kO;
        !kQ[nZ(0xfe8)]?.[nZ(0x608)](kN?.[nZ(0x1350)]) &&
          Math[nZ(0xa6b)]() < bh &&
          bk(kM, kQ);
      }
    }
  },
  bq = [
    new aC(0x1, 0x0, 0x0),
    new aC(-0x1, 0x0, 0x0),
    new aC(0x0, 0x0, 0x1),
    new aC(0x0, 0x0, -0x1),
  ];
function br(kM, kN) {
  const o0 = lI;
  if (Math[o0(0xa6b)]() > 0.25) return;
  let kO = bq[Math[o0(0x1498)](Math[o0(0xa6b)]() * bq[o0(0x6e9)])],
    kQ = kM[o0(0xead)](kO);
  kQ?.[o0(0x1350)] === kN[o0(0xfb6)] &&
    kQ["above"]()?.[o0(0x5b0)] &&
    kQ[o0(0x117b)](kM[o0(0x1350)]);
}
var bu = class {
    constructor() {
      const o1 = lI;
      this[o1(0xf77)] = this[o1(0xf77)][o1(0x12ab)](this);
    }
    [lI(0xf77)]({ block: kM }, { params: kN }) {
      const o2 = lI;
      let kO = kM[o2(0x1631)]();
      if (kO && kO[o2(0x1110)]() === 0x0) {
        let { dead_block: kQ } = kN;
        kM[o2(0x117b)](kQ);
      } else br(kM, kN);
    }
  },
  bv = class {
    constructor() {
      const o3 = lI;
      this[o3(0xf77)] = this[o3(0xf77)][o3(0x12ab)](this);
    }
    [lI(0xf77)]({ block: kM, dimension: kN }, { params: kO }) {
      const o4 = lI;
      if (
        Math[o4(0xa6b)]() *
          aq[o4(0x1364)][
            "randomTickSpeed"
          ] <=
          0.2 &&
        kM[o4(0x12e9)]()[o4(0x5b0)]
      ) {
        let { color: kQ } = kO,
          kR = new ap();
        (kQ && kR[o4(0xdc8)](o4(0x635), aH[o4(0x3b6)](kQ)),
          kN[o4(0xf02)](o4(0x938), kM[o4(0x638)](), kR));
      }
    }
  },
  bw = class {
    constructor() {
      const o5 = lI;
      this[o5(0xf77)] =
        this["onRandomTick"][o5(0x12ab)](
          this,
        );
    }
    ["onRandomTick"](
      { block: kM, dimension: kN },
      { params: kO },
    ) {
      const o6 = lI;
      let { particle: kQ, spawn_rate: kR } = kO;
      if (
        Math[o6(0xa6b)]() *
          au["gameRules"][o6(0x981)] <=
        kR
      )
        try {
          kM["above"]()["isAir"] &&
            kN["spawnParticle"](
              kQ,
              kM["center"](),
            );
        } catch {}
    }
  };
function bx(kM, kN) {
  const o7 = lI;
  let { feature: kO } = kN;
  kM[o7(0x102a)][o7(0x8df)](kO, kM[o7(0x430)]) && kM[o7(0x117b)](o7(0x58e));
}
var by = class {
    constructor() {
      const o8 = lI;
      ((this[
        "onPlayerInteract"
      ] = this[o8(0x2f1)][o8(0x12ab)](this)),
        (this[o8(0xf77)] = this[o8(0xf77)]["bind"](this)));
    }
    [lI(0x2f1)]({ block: kM, player: kN }, { params: kO }) {
      const o9 = lI;
      if (kN) {
        let kQ = aM[
          "getEquippedItem"
        ](kN, av[o9(0x74a)]);
        if (
          !kQ ||
          kQ[o9(0x1350)] !==
            "minecraft:bone_meal"
        )
          return;
        let { permutation: kR } = kM,
          kS = Number(kR[o9(0x8f6)](o9(0x16e8)));
        if (
          (b6(kM),
          aP["decrementStack"](kN),
          kN[o9(0x5c7)]() === aw[o9(0x18c0)])
        ) {
          bx(kM, kO);
          return;
        }
        if (Math[o9(0xa6b)]() < 0.45) {
          let kT = Math[o9(0x1f5)](0x1, kS + 0x1),
            kV = kR[o9(0x617)](o9(0x16e8), kT);
          (kM[o9(0x1689)](kV), kT === 0x1 && bx(kM, kO));
        }
      }
    }
    [lI(0xf77)]({ block: kM }, { params: kN }) {
      const ob = lI;
      let { permutation: kO } = kM,
        kQ = Number(kO[ob(0x8f6)](ob(0x16e8)));
      if (kQ === 0x1) bx(kM, kN);
      else {
        let kR = kO[ob(0x617)](ob(0x16e8), kQ + 0x1);
        kM[ob(0x1689)](kR);
      }
    }
  },
  bz = class {
    constructor() {
      const oc = lI;
      ((this[oc(0x69f)] =
        this["onHitEntity"][oc(0x12ab)](this)),
        (this[oc(0x170d)] =
          this["onMineBlock"][oc(0x12ab)](
            this,
          )));
    }
    ["onHitEntity"]({ hitEntity: kM }) {
      const of = lI;
      aP[of(0x160c)](kM, 0x1);
    }
    ["onMineBlock"]({ source: kM }) {
      const og = lI;
      aP[og(0x160c)](kM, 0x1);
    }
  },
  bA = class l3 {
    constructor(kM, kN) {
      const oh = lI;
      ((this[oh(0x114f)] = kM), (this[oh(0x12b4)] = kN));
      let kO = this["provider"][oh(0x1573)](kN);
      this[oh(0x6b3)] = typeof kO == oh(0xc85) ? this[oh(0xea5)](kO) : {};
    }
    static [lI(0xfc8)] = new WeakMap();
    [lI(0x6b3)];
    [lI(0x82e)] = !0x1;
    [lI(0x870)];
    static [lI(0x16b8)](kM, kN) {
      const oj = lI;
      if (kM instanceof ax && !kM[oj(0x651)]) return;
      this["instances"][oj(0x184f)](kM) ||
        this[oj(0xfc8)]["set"](kM, new Map());
      let kO = this[oj(0xfc8)][oj(0x2f2)](kM);
      return (
        kO[oj(0x184f)](kN) || kO[oj(0xa01)](kN, new l3(kM, kN)),
        kO[oj(0x2f2)](kN)
      );
    }
    get ["id"]() {
      return this["dataId"];
    }
    [lI(0xad4)]() {
      const ok = lI;
      ((this[ok(0x6b3)] = {}), this[ok(0x475)]());
    }
    [lI(0x474)](kM) {
      const om = lI;
      this[om(0x184f)](kM) &&
        (delete this["data"][kM], this[om(0xc66)]());
    }
    ["forEach"](kM) {
      const op = lI;
      for (let kN in this["data"]) kM(kN, this[op(0x6b3)][kN]);
    }
    ["get"](kM) {
      const oq = lI;
      return this[oq(0x6b3)][kM];
    }
    [lI(0x1842)]() {
      const ou = lI;
      return { ...this[ou(0x6b3)] };
    }
    [lI(0x184f)](kM) {
      return kM in this["data"];
    }
    [lI(0x110e)]() {
      const ov = lI;
      return Object["keys"](this[ov(0x6b3)]);
    }
    [lI(0xa01)](kM, kN) {
      const ow = lI;
      ((this[ow(0x6b3)][kM] = kN), this[ow(0xc66)]());
    }
    [lI(0x475)]() {
      const ox = lI;
      if (
        this[ox(0x114f)] instanceof az ||
        this["provider"][ox(0x651)]
      ) {
        let kM = this[ox(0x1231)]();
        if (kM === this[ox(0x870)]) return;
        ((this[ox(0x870)] = kM),
          this["provider"][ox(0x2a7)](
            this[ox(0x12b4)],
            kM,
          ));
      }
    }
    [lI(0x1231)]() {
      const oy = lI;
      return JSON[oy(0x918)](this[oy(0x6b3)]);
    }
    [lI(0xea5)](kM) {
      const oz = lI;
      try {
        return JSON[oz(0xf22)](kM);
      } catch {
        return {};
      }
    }
    [lI(0xc66)]() {
      const oA = lI;
      this[oA(0x82e)] ||
        ((this[oA(0x82e)] = !0x0),
        ay["runTimeout"](() => {
          const oB = oA;
          (this["save"](), (this[oB(0x82e)] = !0x1));
        }, 0x2));
    }
  };
function bB(kM, kN) {
  const oC = lI;
  let kO = bA[oC(0x16b8)](kM, kN);
  if (kO instanceof bA) return kO;
  throw new Error(
    "Inst\u00e2ncia de DynamicDatabase n\u00e3o encontrada para o provedor fornecido.",
  );
}
var bC = {
    "solariscore:crop": b9,
    "solariscore:door": bf,
    "solariscore:egg": bp,
    "solariscore:grass": bu,
    "solariscore:leaves":
      bv,
    "solariscore:particle_emitter":
      bw,
    "solariscore:sapling":
      by,
  },
  bD = {
    "solariscore:durability_sensor":
      bz,
  },
  bE = class {
    [lI(0x253)](kM) {
      const oD = lI;
      S[oD(0xfa7)][oD(0x16a0)][oD(0xd60)](({ blockComponentRegistry: kN }) => {
        const oE = oD;
        for (let kO of kM) {
          let kQ = bC[kO];
          kQ && kN[oE(0x29c)](kO, new kQ());
        }
      });
    }
    [lI(0x3c4)](kM) {
      const oF = lI;
      S["beforeEvents"][oF(0x16a0)][
        oF(0xd60)
      ](({ itemComponentRegistry: kN }) => {
        const oG = oF;
        for (let kO of kM) {
          let kQ = bD[kO];
          kQ && kN[oG(0x29c)](kO, new kQ());
        }
      });
    }
  },
  bF = new bE(),
  bG = class {
    [lI(0xac0)] = new Map();
    [lI(0x1247)](kM, kN) {
      const oH = lI;
      let kO = this["eventsMap"][oH(0x2f2)](kM);
      if (kO) {
        for (let kQ of kO) kQ(kN);
      }
    }
    ["on"](kM, kN) {
      const oI = lI;
      let kO = this["eventsMap"][oI(0x2f2)](kM);
      (kO || ((kO = new Set()), this[oI(0xac0)][oI(0xa01)](kM, kO)),
        kO[oI(0x5bc)](kN));
    }
    [lI(0xe53)](kM, kN) {
      const oJ = lI;
      let kO = this[oJ(0xac0)][oJ(0x2f2)](kM);
      kO &&
        (kO[oJ(0x474)](kN),
        kO[oJ(0x7d6)] ||
          this["eventsMap"][oJ(0x474)](kM));
    }
  },
  bH = new bG();
import {
  EntityDamageCause as bI,
  EquipmentSlot as bJ,
  Player as bK,
  system as bL,
} from "@minecraft/server";
import {
  EquipmentSlot as bM,
  GameMode as bN,
  InputPermissionCategory as bO,
  system as bP,
  world as bQ,
} from "@minecraft/server";
var bR = ((kM) => (
    (kM[lI(0x15e5)] =
      "minecraft:bamboo_jungle"),
    (kM[lI(0x682)] =
      "minecraft:bamboo_jungle_hills"),
    (kM[lI(0x292)] = lI(0x40b)),
    (kM["Beach"] = lI(0x1604)),
    (kM["BirchForest"] = lI(0x62f)),
    (kM[lI(0x101e)] = lI(0xd9e)),
    (kM[
      "BirchForestHillsMutated"
    ] = lI(0x190e)),
    (kM[lI(0x1385)] = lI(0x1561)),
    (kM[lI(0x723)] =
      "minecraft:cherry_grove"),
    (kM[lI(0x131e)] = lI(0xb40)),
    (kM[lI(0x657)] = lI(0x1759)),
    (kM[lI(0xda1)] = lI(0x530)),
    (kM[lI(0x41b)] = lI(0x70b)),
    (kM["ColdTaigaMutated"] =
      lI(0x181f)),
    (kM[lI(0x1429)] =
      "minecraft:crimson_forest"),
    (kM[lI(0x77b)] = lI(0xc34)),
    (kM[lI(0x408)] = lI(0x18ff)),
    (kM[lI(0xf82)] = lI(0xd64)),
    (kM[
      "DeepLukewarmOcean"
    ] = lI(0xb15)),
    (kM["DeepOcean"] = lI(0x128c)),
    (kM[lI(0xd26)] =
      "minecraft:deep_warm_ocean"),
    (kM[lI(0x8c2)] = lI(0x6d2)),
    (kM[lI(0xa19)] = lI(0x9b5)),
    (kM[lI(0x445)] = lI(0xcb0)),
    (kM[lI(0x89d)] = lI(0x16fc)),
    (kM["ExtremeHills"] =
      "minecraft:extreme_hills"),
    (kM["ExtremeHillsEdge"] =
      lI(0xfd7)),
    (kM[lI(0x240)] =
      "minecraft:extreme_hills_mutated"),
    (kM[lI(0xe0b)] = lI(0x44f)),
    (kM[lI(0x8fb)] = lI(0x478)),
    (kM["FlowerForest"] = lI(0xc5d)),
    (kM[lI(0x187a)] = lI(0x16f6)),
    (kM[lI(0xe0c)] =
      "minecraft:forest_hills"),
    (kM[lI(0x8ec)] = lI(0x793)),
    (kM[lI(0x100d)] =
      "minecraft:frozen_peaks"),
    (kM["FrozenRiver"] = lI(0x57f)),
    (kM[lI(0xcb1)] = lI(0xc28)),
    (kM[lI(0x174b)] = lI(0x7cd)),
    (kM[lI(0x7be)] = lI(0x178a)),
    (kM[lI(0x145c)] = lI(0x11f4)),
    (kM["IcePlainsSpikes"] =
      lI(0x1111)),
    (kM[lI(0x419)] =
      "minecraft:jagged_peaks"),
    (kM["Jungle"] = lI(0x692)),
    (kM[lI(0x152b)] = lI(0x4e5)),
    (kM[lI(0xc35)] = lI(0x1293)),
    (kM["JungleHills"] =
      "minecraft:jungle_hills"),
    (kM[lI(0x771)] = lI(0x13fb)),
    (kM[lI(0x67b)] =
      "minecraft:legacy_frozen_ocean"),
    (kM["LukewarmOcean"] = lI(0x3bc)),
    (kM[lI(0xf81)] = lI(0xd5f)),
    (kM["MangroveSwamp"] = lI(0xc4a)),
    (kM[lI(0x265)] = lI(0x13c3)),
    (kM[lI(0x173a)] = lI(0x1913)),
    (kM[lI(0x1f3)] = lI(0x8fd)),
    (kM[lI(0xc8d)] =
      "minecraft:mesa"),
    (kM[lI(0x13e3)] = lI(0x47c)),
    (kM[lI(0x130c)] =
      "minecraft:mesa_plateau"),
    (kM[
      "MesaPlateauMutated"
    ] = lI(0x1290)),
    (kM["MesaPlateauStone"] =
      "minecraft:mesa_plateau_stone"),
    (kM[lI(0x1582)] =
      "minecraft:mesa_plateau_stone_mutated"),
    (kM[lI(0xb35)] =
      "minecraft:mushroom_island"),
    (kM[lI(0xd83)] = lI(0xd1d)),
    (kM[lI(0x9f6)] =
      "minecraft:ocean"),
    (kM[lI(0xaa7)] = lI(0x1155)),
    (kM[lI(0xff6)] = lI(0x1619)),
    (kM[
      "RedwoodTaigaHillsMutated"
    ] = lI(0x192c)),
    (kM[lI(0x1664)] = lI(0x14cb)),
    (kM[lI(0x837)] = lI(0xc9b)),
    (kM[lI(0x7d3)] = lI(0xaa4)),
    (kM[lI(0x7e1)] = lI(0x5d4)),
    (kM[lI(0x5fa)] = lI(0x536)),
    (kM[lI(0x13d5)] = lI(0xe52)),
    (kM["SavannaPlateau"] =
      "minecraft:savanna_plateau"),
    (kM[lI(0x129e)] = lI(0x1507)),
    (kM[lI(0x10c0)] = lI(0x17de)),
    (kM[lI(0xa9d)] = lI(0x17f2)),
    (kM[lI(0x328)] = lI(0x16bd)),
    (kM[lI(0x18ae)] = lI(0x15d7)),
    (kM[lI(0x33a)] = lI(0xff8)),
    (kM[lI(0xd4e)] = lI(0xdf4)),
    (kM["SwamplandMutated"] =
      lI(0x52b)),
    (kM[lI(0x18b0)] = lI(0x11bf)),
    (kM["TaigaHills"] = lI(0x18f7)),
    (kM[lI(0xc82)] =
      "minecraft:taiga_mutated"),
    (kM[lI(0xed3)] = lI(0x12d8)),
    (kM[lI(0x391)] = lI(0xb7e)),
    (kM[lI(0x10aa)] = lI(0xf92)),
    kM
  ))(bR || {}),
  bS = ((kM) => (
    (kM[lI(0x3a1)] = lI(0x35e)),
    (kM[lI(0x1303)] = lI(0x12b9)),
    (kM["AcaciaDoubleSlab"] =
      lI(0xa5e)),
    (kM["AcaciaFence"] = lI(0xa88)),
    (kM[lI(0x8c3)] = lI(0x3a3)),
    (kM[lI(0x154d)] = lI(0xf34)),
    (kM[lI(0xd59)] = lI(0x5f6)),
    (kM["AcaciaLog"] =
      "minecraft:acacia_log"),
    (kM["AcaciaPlanks"] = lI(0x660)),
    (kM[lI(0x1ba)] = lI(0x233)),
    (kM[lI(0x3d8)] = lI(0x800)),
    (kM[lI(0xaa9)] =
      "minecraft:acacia_shelf"),
    (kM[lI(0x14c5)] =
      "minecraft:acacia_slab"),
    (kM[lI(0x15dc)] = lI(0xb42)),
    (kM[lI(0x888)] = lI(0x140f)),
    (kM[lI(0xe97)] = lI(0x11d4)),
    (kM[lI(0x1460)] = lI(0x373)),
    (kM["AcaciaWood"] =
      "minecraft:acacia_wood"),
    (kM[lI(0x29a)] =
      "minecraft:activator_rail"),
    (kM[lI(0x184e)] = lI(0x58e)),
    (kM[lI(0x33d)] = lI(0x1466)),
    (kM[lI(0x18bf)] = lI(0x194)),
    (kM[lI(0x13ce)] =
      "minecraft:amethyst_block"),
    (kM[lI(0x1509)] = lI(0xc91)),
    (kM[lI(0xfd3)] = lI(0x16c2)),
    (kM["Andesite"] = lI(0x1313)),
    (kM[lI(0xc6a)] = lI(0xd2b)),
    (kM[lI(0x227)] = lI(0x6e4)),
    (kM[lI(0xd06)] = lI(0x147e)),
    (kM[lI(0xf5c)] = lI(0x1075)),
    (kM["Anvil"] = lI(0x334)),
    (kM["Azalea"] = lI(0xabf)),
    (kM[lI(0x9e9)] = lI(0x84e)),
    (kM[lI(0x1672)] = lI(0x1784)),
    (kM[lI(0xf05)] = lI(0x18bb)),
    (kM[lI(0xf35)] = lI(0xcf2)),
    (kM[lI(0xe26)] =
      "minecraft:bamboo_block"),
    (kM["BambooButton"] = lI(0xa98)),
    (kM[lI(0x12a5)] = lI(0x19e)),
    (kM["BambooDoubleSlab"] =
      "minecraft:bamboo_double_slab"),
    (kM[lI(0x10ec)] = lI(0x61a)),
    (kM["BambooFenceGate"] =
      lI(0x18ce)),
    (kM[lI(0xd7c)] = lI(0xfbe)),
    (kM[lI(0x595)] = lI(0x690)),
    (kM[lI(0x17d0)] = lI(0x11ad)),
    (kM[lI(0x3a8)] = lI(0x13cc)),
    (kM[
      "BambooMosaicStairs"
    ] = lI(0xa9b)),
    (kM["BambooPlanks"] =
      "minecraft:bamboo_planks"),
    (kM[lI(0x178e)] =
      "minecraft:bamboo_pressure_plate"),
    (kM[lI(0x6db)] =
      "minecraft:bamboo_sapling"),
    (kM["BambooShelf"] = lI(0x895)),
    (kM[lI(0xbe9)] =
      "minecraft:bamboo_slab"),
    (kM[lI(0x1286)] = lI(0xcb6)),
    (kM[lI(0xb1e)] = lI(0x18e8)),
    (kM[lI(0x903)] = lI(0x679)),
    (kM["BambooWallSign"] =
      lI(0x1025)),
    (kM["Barrel"] = lI(0x1728)),
    (kM[lI(0x640)] = lI(0x2df)),
    (kM[lI(0xb84)] = lI(0x5d6)),
    (kM[lI(0x10af)] =
      "minecraft:beacon"),
    (kM[lI(0xc29)] = lI(0x17e7)),
    (kM[lI(0x554)] = lI(0xe6f)),
    (kM[lI(0xc90)] =
      "minecraft:bee_nest"),
    (kM["Beehive"] = lI(0x844)),
    (kM[lI(0x5da)] = lI(0x14b5)),
    (kM["Bell"] = lI(0x79d)),
    (kM[lI(0xe1e)] = lI(0xa56)),
    (kM[lI(0x55a)] = lI(0xbc6)),
    (kM["BirchDoor"] = lI(0x7d1)),
    (kM["BirchDoubleSlab"] =
      lI(0x754)),
    (kM[lI(0x12c2)] =
      "minecraft:birch_fence"),
    (kM[lI(0xdf2)] = lI(0x649)),
    (kM["BirchHangingSign"] =
      lI(0x212)),
    (kM[lI(0x14d5)] = lI(0x8d2)),
    (kM[lI(0x4d4)] = lI(0x1797)),
    (kM[lI(0x181d)] = lI(0x156d)),
    (kM[
      "BirchPressurePlate"
    ] = lI(0x9de)),
    (kM[lI(0xcbb)] =
      "minecraft:birch_sapling"),
    (kM[lI(0xe5c)] = lI(0x164)),
    (kM[lI(0x1829)] = lI(0x3ba)),
    (kM[lI(0x381)] =
      "minecraft:birch_stairs"),
    (kM[lI(0x4ca)] = lI(0x18e5)),
    (kM["BirchTrapdoor"] = lI(0x235)),
    (kM["BirchWallSign"] = lI(0x149e)),
    (kM[lI(0xb2c)] =
      "minecraft:birch_wood"),
    (kM["BlackCandle"] = lI(0xe49)),
    (kM[lI(0x905)] =
      "minecraft:black_candle_cake"),
    (kM["BlackCarpet"] = lI(0xed1)),
    (kM[lI(0x51a)] = lI(0x1430)),
    (kM[lI(0xd76)] = lI(0x13b3)),
    (kM[lI(0x1463)] = lI(0x39e)),
    (kM[lI(0x91b)] =
      "minecraft:black_shulker_box"),
    (kM[lI(0x8fa)] = lI(0x13ee)),
    (kM[lI(0x1505)] = lI(0xc05)),
    (kM[lI(0x16f9)] = lI(0x206)),
    (kM[lI(0x1099)] = lI(0xf1a)),
    (kM[lI(0x1128)] = lI(0x1807)),
    (kM[lI(0x1331)] = lI(0x6ec)),
    (kM[lI(0xdf9)] = lI(0x15d4)),
    (kM["BlackstoneStairs"] =
      "minecraft:blackstone_stairs"),
    (kM[lI(0x505)] = lI(0xd78)),
    (kM["BlastFurnace"] = lI(0x1104)),
    (kM[lI(0x132b)] = lI(0xf07)),
    (kM[lI(0x10ad)] = lI(0xd72)),
    (kM["BlueCarpet"] = lI(0x1861)),
    (kM[lI(0xd6d)] = lI(0xf1d)),
    (kM[lI(0x123e)] = lI(0x11a1)),
    (kM[lI(0x1855)] = lI(0x217)),
    (kM[lI(0x811)] =
      "minecraft:blue_ice"),
    (kM["BlueOrchid"] = lI(0xc83)),
    (kM[lI(0x1671)] = lI(0x1b2)),
    (kM[lI(0x7e7)] = lI(0x201)),
    (kM[lI(0xdf5)] = lI(0x9bf)),
    (kM[lI(0x10c4)] = lI(0xa51)),
    (kM[lI(0x590)] = lI(0x17db)),
    (kM[lI(0x10de)] = lI(0x1799)),
    (kM[lI(0xd4a)] = lI(0x1346)),
    (kM[lI(0x11b4)] = lI(0x5c8)),
    (kM[lI(0x8c7)] = lI(0xa80)),
    (kM[lI(0xc31)] = lI(0xd92)),
    (kM["BrainCoralFan"] =
      "minecraft:brain_coral_fan"),
    (kM[lI(0x1142)] = lI(0xda0)),
    (kM[lI(0x185c)] = lI(0x20c)),
    (kM[lI(0x11aa)] = lI(0x1623)),
    (kM["BrickDoubleSlab"] =
      lI(0x1405)),
    (kM[lI(0x17ba)] = lI(0xd28)),
    (kM[lI(0x1646)] = lI(0xbf5)),
    (kM["BrickWall"] = lI(0xe02)),
    (kM[lI(0x42b)] = lI(0x9ed)),
    (kM[lI(0x66d)] = lI(0x187f)),
    (kM["BrownCarpet"] = lI(0x628)),
    (kM["BrownConcrete"] =
      "minecraft:brown_concrete"),
    (kM[lI(0x14e1)] = lI(0x1267)),
    (kM[lI(0x161c)] = lI(0x389)),
    (kM[lI(0xfe4)] = lI(0xc04)),
    (kM[
      "BrownMushroomBlock"
    ] =
      "minecraft:brown_mushroom_block"),
    (kM["BrownShulkerBox"] =
      lI(0x23d)),
    (kM[lI(0x91d)] = lI(0x65f)),
    (kM[lI(0x17a5)] = lI(0x150d)),
    (kM[lI(0x4da)] = lI(0x11ac)),
    (kM[lI(0x380)] = lI(0xcaf)),
    (kM[lI(0x18ea)] = lI(0x7b5)),
    (kM["BubbleCoral"] = lI(0xf60)),
    (kM[lI(0x97c)] = lI(0x1903)),
    (kM["BubbleCoralFan"] =
      lI(0x1f1)),
    (kM[
      "BubbleCoralWallFan"
    ] =
      "minecraft:bubble_coral_wall_fan"),
    (kM[lI(0x105c)] =
      "minecraft:budding_amethyst"),
    (kM[lI(0x168e)] = lI(0xffc)),
    (kM["Cactus"] =
      "minecraft:cactus"),
    (kM["CactusFlower"] = lI(0x847)),
    (kM["Cake"] = lI(0xe9e)),
    (kM[lI(0xecf)] =
      "minecraft:calcite"),
    (kM[lI(0x1213)] = lI(0x7d8)),
    (kM["Camera"] = lI(0x1132)),
    (kM[lI(0x17ee)] =
      "minecraft:campfire"),
    (kM[lI(0x1148)] = lI(0x1727)),
    (kM[lI(0x1443)] =
      "minecraft:candle_cake"),
    (kM[lI(0x7d0)] =
      "minecraft:carrots"),
    (kM[lI(0xafd)] =
      "minecraft:cartography_table"),
    (kM[lI(0xfb3)] =
      "minecraft:carved_pumpkin"),
    (kM[lI(0x41d)] = lI(0x97e)),
    (kM[lI(0x1241)] =
      "minecraft:cave_vines"),
    (kM[lI(0x636)] =
      "minecraft:cave_vines_body_with_berries"),
    (kM[lI(0x1236)] =
      "minecraft:cave_vines_head_with_berries"),
    (kM[lI(0x186d)] = lI(0x630)),
    (kM[lI(0x121d)] =
      "minecraft:chemical_heat"),
    (kM[lI(0xd2c)] = lI(0xdf7)),
    (kM["CherryDoor"] = lI(0xafb)),
    (kM[lI(0xcf4)] = lI(0xa44)),
    (kM[lI(0x12aa)] = lI(0x329)),
    (kM[lI(0xe32)] = lI(0xb30)),
    (kM[
      "CherryHangingSign"
    ] = lI(0x1793)),
    (kM[lI(0x1485)] = lI(0xb08)),
    (kM[lI(0xd51)] = lI(0xc65)),
    (kM["CherryPlanks"] = lI(0xbe4)),
    (kM[lI(0x17c5)] = lI(0xd13)),
    (kM[lI(0x150a)] =
      "minecraft:cherry_sapling"),
    (kM[lI(0x18c5)] = lI(0x1644)),
    (kM["CherrySlab"] =
      "minecraft:cherry_slab"),
    (kM[lI(0x7b1)] = lI(0xa7c)),
    (kM[lI(0x5cc)] = lI(0x4b4)),
    (kM[lI(0x14e6)] =
      "minecraft:cherry_trapdoor"),
    (kM["CherryWallSign"] =
      lI(0x662)),
    (kM["CherryWood"] = lI(0x209)),
    (kM["Chest"] = lI(0x16f1)),
    (kM[lI(0xf2c)] = lI(0x137b)),
    (kM[lI(0x90b)] =
      "minecraft:chiseled_bookshelf"),
    (kM[lI(0x179)] = lI(0xd4f)),
    (kM[
      "ChiseledDeepslate"
    ] = lI(0x1826)),
    (kM[lI(0x17c0)] = lI(0x16b1)),
    (kM[
      "ChiseledPolishedBlackstone"
    ] = lI(0x1563)),
    (kM[lI(0x1896)] = lI(0x17e6)),
    (kM[lI(0x1457)] = lI(0xcc2)),
    (kM[
      "ChiseledResinBricks"
    ] = lI(0x110f)),
    (kM[lI(0x10b9)] = lI(0x18b3)),
    (kM[
      "ChiseledStoneBricks"
    ] = lI(0x1a9)),
    (kM["ChiseledTuff"] = lI(0xb01)),
    (kM[lI(0x859)] =
      "minecraft:chiseled_tuff_bricks"),
    (kM[lI(0x1779)] =
      "minecraft:chorus_flower"),
    (kM[lI(0xbc5)] = lI(0x12b8)),
    (kM[lI(0x14f0)] = lI(0x159b)),
    (kM["ClosedEyeblossom"] =
      lI(0x1721)),
    (kM[lI(0x319)] = lI(0xb6c)),
    (kM[lI(0x6a7)] = lI(0x3c7)),
    (kM[lI(0x65a)] = lI(0xfd8)),
    (kM[lI(0xa4f)] =
      "minecraft:cobbled_deepslate"),
    (kM[
      "CobbledDeepslateDoubleSlab"
    ] = lI(0x13c9)),
    (kM[lI(0xf75)] = lI(0xdb0)),
    (kM[lI(0x113a)] = lI(0x1d5)),
    (kM[lI(0x141f)] = lI(0x149c)),
    (kM[lI(0x16f)] = lI(0x1790)),
    (kM[lI(0x174e)] = lI(0xaa1)),
    (kM[lI(0x48d)] = lI(0xfa4)),
    (kM[lI(0xaf0)] =
      "minecraft:cobblestone_wall"),
    (kM[lI(0x14c0)] = lI(0xf2a)),
    (kM[lI(0x10c8)] =
      "minecraft:colored_torch_blue"),
    (kM[lI(0x7ea)] = lI(0xac4)),
    (kM[lI(0x193)] = lI(0x66c)),
    (kM[lI(0x383)] = lI(0x63b)),
    (kM[lI(0x9d9)] = lI(0x307)),
    (kM[lI(0x4f9)] =
      "minecraft:composter"),
    (kM["CompoundCreator"] =
      lI(0x69e)),
    (kM[lI(0x22b)] = lI(0x1345)),
    (kM[lI(0x1391)] = lI(0x65c)),
    (kM[lI(0xdce)] = lI(0x1344)),
    (kM["CopperBulb"] =
      "minecraft:copper_bulb"),
    (kM["CopperChain"] = lI(0x7c1)),
    (kM[lI(0x254)] = lI(0x369)),
    (kM["CopperDoor"] = lI(0x7ce)),
    (kM[lI(0x1648)] = lI(0x175a)),
    (kM[lI(0xbfd)] =
      "minecraft:copper_grate"),
    (kM["CopperLantern"] = lI(0x49a)),
    (kM["CopperOre"] = lI(0x51b)),
    (kM[lI(0x138b)] = lI(0xd42)),
    (kM["CopperTrapdoor"] =
      lI(0xa15)),
    (kM[lI(0x7f6)] = lI(0x12e2)),
    (kM[lI(0xe5e)] =
      "minecraft:cracked_deepslate_bricks"),
    (kM[
      "CrackedDeepslateTiles"
    ] = lI(0x2ff)),
    (kM[lI(0x14d9)] = lI(0xced)),
    (kM[lI(0x471)] = lI(0xd93)),
    (kM[lI(0x13b8)] = lI(0x12a9)),
    (kM[lI(0x15c8)] = lI(0x1349)),
    (kM[lI(0xd68)] = lI(0x83b)),
    (kM[lI(0x7ec)] =
      "minecraft:creaking_heart"),
    (kM[lI(0x133b)] = lI(0x11eb)),
    (kM[lI(0x14b6)] = lI(0x98d)),
    (kM[lI(0xf0b)] = lI(0x14ae)),
    (kM[lI(0x1029)] =
      "minecraft:crimson_double_slab"),
    (kM[lI(0x2ab)] = lI(0xd6f)),
    (kM[lI(0xb10)] = lI(0x1712)),
    (kM[lI(0x751)] =
      "minecraft:crimson_fungus"),
    (kM[lI(0x1838)] = lI(0x1081)),
    (kM[lI(0x1690)] = lI(0x1ad)),
    (kM[lI(0xf19)] = lI(0xc21)),
    (kM[lI(0xb56)] = lI(0x6dc)),
    (kM[
      "CrimsonPressurePlate"
    ] =
      "minecraft:crimson_pressure_plate"),
    (kM[lI(0x549)] = lI(0x2d7)),
    (kM[lI(0x385)] = lI(0xa78)),
    (kM[lI(0x487)] = lI(0x1392)),
    (kM[lI(0x1179)] = lI(0x140b)),
    (kM[lI(0xf6e)] = lI(0xae3)),
    (kM["CrimsonStem"] = lI(0x1bc)),
    (kM[lI(0x16cb)] = lI(0x18ec)),
    (kM[lI(0xd39)] = lI(0xb0d)),
    (kM[lI(0x16b6)] = lI(0x1372)),
    (kM[lI(0x25d)] =
      "minecraft:cut_copper"),
    (kM[lI(0xfa6)] =
      "minecraft:cut_copper_slab"),
    (kM[lI(0x13b5)] = lI(0x10b0)),
    (kM["CutRedSandstone"] =
      lI(0xee7)),
    (kM[lI(0x437)] =
      "minecraft:cut_red_sandstone_double_slab"),
    (kM[lI(0x17fe)] =
      "minecraft:cut_red_sandstone_slab"),
    (kM[lI(0x16c6)] =
      "minecraft:cut_sandstone"),
    (kM[lI(0xa87)] = lI(0x9c3)),
    (kM[lI(0xf97)] = lI(0x144f)),
    (kM["CyanCandle"] = lI(0x1028)),
    (kM[lI(0x18cf)] = lI(0xdca)),
    (kM[lI(0xbc7)] = lI(0x678)),
    (kM[lI(0xddf)] = lI(0xa9f)),
    (kM[lI(0x15ea)] = lI(0x12cb)),
    (kM[lI(0x831)] = lI(0xe4e)),
    (kM[lI(0x13f9)] = lI(0x5d2)),
    (kM[lI(0xa92)] = lI(0x117a)),
    (kM[
      "CyanStainedGlassPane"
    ] = lI(0x105b)),
    (kM[lI(0x1103)] = lI(0xe5d)),
    (kM[lI(0x7c8)] =
      "minecraft:cyan_wool"),
    (kM[lI(0xcbd)] =
      "minecraft:damaged_anvil"),
    (kM["Dandelion"] = lI(0xdb3)),
    (kM[lI(0xd21)] = lI(0x6dd)),
    (kM[lI(0x73a)] = lI(0xa10)),
    (kM[lI(0x8c5)] = lI(0x1311)),
    (kM[lI(0x1878)] = lI(0xde9)),
    (kM[lI(0x11d6)] =
      "minecraft:dark_oak_fence_gate"),
    (kM[lI(0x114e)] = lI(0x2a5)),
    (kM[lI(0x52c)] = lI(0x1f6)),
    (kM[lI(0x226)] = lI(0x10fa)),
    (kM[lI(0x304)] = lI(0xa7b)),
    (kM[lI(0x1597)] = lI(0x18aa)),
    (kM[lI(0x15f8)] = lI(0x96e)),
    (kM[lI(0x427)] = lI(0x1306)),
    (kM[lI(0x7c3)] =
      "minecraft:dark_oak_slab"),
    (kM["DarkOakStairs"] = lI(0x3bd)),
    (kM[lI(0xe65)] =
      "minecraft:dark_oak_trapdoor"),
    (kM[lI(0xf46)] = lI(0xebc)),
    (kM[lI(0xe67)] = lI(0xe1d)),
    (kM[lI(0xa4e)] =
      "minecraft:dark_prismarine_double_slab"),
    (kM[
      "DarkPrismarineSlab"
    ] = lI(0x11ea)),
    (kM[lI(0xa68)] = lI(0xeb7)),
    (kM[
      "DarkoakStandingSign"
    ] = lI(0x4e6)),
    (kM["DarkoakWallSign"] =
      lI(0x16d0)),
    (kM["DaylightDetector"] =
      lI(0x68d)),
    (kM[
      "DaylightDetectorInverted"
    ] =
      "minecraft:daylight_detector_inverted"),
    (kM[lI(0x15b9)] = lI(0x4dd)),
    (kM[
      "DeadBrainCoralBlock"
    ] = lI(0x9f8)),
    (kM[
      "DeadBrainCoralFan"
    ] = lI(0x6c3)),
    (kM[lI(0x1776)] = lI(0x796)),
    (kM["DeadBubbleCoral"] =
      "minecraft:dead_bubble_coral"),
    (kM[lI(0x167b)] = lI(0xb07)),
    (kM[
      "DeadBubbleCoralFan"
    ] =
      "minecraft:dead_bubble_coral_fan"),
    (kM[lI(0x6cb)] = lI(0xa9c)),
    (kM["DeadFireCoral"] = lI(0xe71)),
    (kM[lI(0x1510)] = lI(0x512)),
    (kM[lI(0x95d)] =
      "minecraft:dead_fire_coral_fan"),
    (kM[lI(0x282)] =
      "minecraft:dead_fire_coral_wall_fan"),
    (kM["DeadHornCoral"] = lI(0x244)),
    (kM[
      "DeadHornCoralBlock"
    ] =
      "minecraft:dead_horn_coral_block"),
    (kM[lI(0x625)] = lI(0x1297)),
    (kM[lI(0x18cd)] = lI(0x1880)),
    (kM[lI(0x15fb)] = lI(0x6f5)),
    (kM[
      "DeadTubeCoralBlock"
    ] = lI(0x14e3)),
    (kM["DeadTubeCoralFan"] =
      lI(0xe96)),
    (kM[lI(0x443)] =
      "minecraft:dead_tube_coral_wall_fan"),
    (kM[lI(0x166f)] = lI(0x1570)),
    (kM[lI(0x7df)] = lI(0x1478)),
    (kM["Deepslate"] = lI(0xa3c)),
    (kM[lI(0x179b)] = lI(0x121f)),
    (kM[lI(0x853)] = lI(0x4ad)),
    (kM[
      "DeepslateBrickStairs"
    ] = lI(0x1114)),
    (kM[lI(0xa95)] =
      "minecraft:deepslate_brick_wall"),
    (kM[lI(0x92d)] = lI(0x4d0)),
    (kM[lI(0x1718)] =
      "minecraft:deepslate_coal_ore"),
    (kM[
      "DeepslateCopperOre"
    ] = lI(0xd5c)),
    (kM[lI(0x20d)] = lI(0x28e)),
    (kM[
      "DeepslateEmeraldOre"
    ] = lI(0x541)),
    (kM[lI(0x1074)] = lI(0x147c)),
    (kM["DeepslateIronOre"] =
      lI(0x607)),
    (kM[lI(0x1431)] = lI(0x13b2)),
    (kM[
      "DeepslateRedstoneOre"
    ] = lI(0x8b4)),
    (kM[lI(0x93e)] = lI(0x268)),
    (kM[lI(0xf84)] = lI(0x2cc)),
    (kM[lI(0x1592)] = lI(0xab7)),
    (kM[lI(0x1822)] =
      "minecraft:deepslate_tile_wall"),
    (kM[lI(0x933)] =
      "minecraft:deepslate_tiles"),
    (kM[lI(0x1154)] = lI(0xd5a)),
    (kM["DetectorRail"] = lI(0x1321)),
    (kM[lI(0x14f7)] = lI(0x14ac)),
    (kM[lI(0x1312)] = lI(0xa96)),
    (kM[lI(0xf15)] = lI(0x5ab)),
    (kM[lI(0x9b9)] = lI(0x1200)),
    (kM[lI(0x6bd)] = lI(0x395)),
    (kM[lI(0x50f)] = lI(0x1847)),
    (kM["DioriteWall"] = lI(0xa2c)),
    (kM[lI(0x112b)] =
      "minecraft:dirt"),
    (kM[lI(0xe7c)] =
      "minecraft:dirt_with_roots"),
    (kM["Dispenser"] = lI(0x1127)),
    (kM[
      "DoubleCutCopperSlab"
    ] = lI(0x1636)),
    (kM[lI(0x225)] = lI(0xa82)),
    (kM[lI(0x440)] = lI(0x9fb)),
    (kM[lI(0x15d2)] = lI(0xa58)),
    (kM[lI(0xb3f)] = lI(0x1008)),
    (kM[lI(0x129a)] =
      "minecraft:dripstone_block"),
    (kM["Dropper"] =
      "minecraft:dropper"),
    (kM[lI(0x157d)] = lI(0x144d)),
    (kM[lI(0xf09)] = lI(0x101b)),
    (kM["Element10"] = lI(0xe2d)),
    (kM["Element100"] = lI(0xe2b)),
    (kM[lI(0x3d7)] = lI(0x12ee)),
    (kM[lI(0xacc)] =
      "minecraft:element_102"),
    (kM[lI(0x137e)] =
      "minecraft:element_103"),
    (kM["Element104"] = lI(0x48c)),
    (kM["Element105"] = lI(0x9a4)),
    (kM[lI(0x1747)] =
      "minecraft:element_106"),
    (kM[lI(0x1693)] = lI(0xce1)),
    (kM[lI(0xe25)] =
      "minecraft:element_108"),
    (kM[lI(0x84b)] = lI(0x147a)),
    (kM[lI(0xd30)] =
      "minecraft:element_11"),
    (kM[lI(0x1897)] = lI(0xdcb)),
    (kM[lI(0x107a)] = lI(0xcf1)),
    (kM[lI(0xcbc)] = lI(0xa2d)),
    (kM[lI(0x11ec)] = lI(0xe3c)),
    (kM[lI(0x1938)] = lI(0x2ae)),
    (kM[lI(0x1376)] = lI(0xac2)),
    (kM[lI(0x50a)] = lI(0x32d)),
    (kM[lI(0xcb7)] = lI(0x1617)),
    (kM[lI(0x2aa)] = lI(0x83f)),
    (kM[lI(0x135d)] = lI(0x16ed)),
    (kM[lI(0xfb9)] = lI(0xa79)),
    (kM["Element14"] = lI(0x16db)),
    (kM["Element15"] = lI(0xf62)),
    (kM[lI(0x470)] = lI(0xbd0)),
    (kM["Element17"] = lI(0xd66)),
    (kM["Element18"] = lI(0x746)),
    (kM[lI(0x546)] = lI(0x140c)),
    (kM["Element2"] =
      "minecraft:element_2"),
    (kM[lI(0x17b4)] =
      "minecraft:element_20"),
    (kM[lI(0x16b4)] = lI(0xb9e)),
    (kM[lI(0xfed)] = lI(0x1002)),
    (kM[lI(0xfa0)] = lI(0x3b7)),
    (kM[lI(0x2a8)] = lI(0xc60)),
    (kM[lI(0x1761)] = lI(0x72b)),
    (kM[lI(0x834)] = lI(0xf8f)),
    (kM[lI(0xeed)] = lI(0x4a7)),
    (kM["Element28"] =
      "minecraft:element_28"),
    (kM[lI(0x609)] = lI(0x87c)),
    (kM[lI(0x3c3)] = lI(0x830)),
    (kM["Element30"] =
      "minecraft:element_30"),
    (kM[lI(0x3a7)] = lI(0x6a5)),
    (kM["Element32"] = lI(0xd8f)),
    (kM[lI(0xc23)] =
      "minecraft:element_33"),
    (kM[lI(0x10a0)] = lI(0x13fa)),
    (kM["Element35"] = lI(0x166e)),
    (kM[lI(0x112f)] =
      "minecraft:element_36"),
    (kM[lI(0xc99)] = lI(0x34a)),
    (kM["Element38"] = lI(0x134c)),
    (kM["Element39"] = lI(0x101a)),
    (kM[lI(0x14ea)] = lI(0x15ac)),
    (kM[lI(0x1c5)] = lI(0xcf0)),
    (kM[lI(0x6f3)] = lI(0x10c5)),
    (kM["Element42"] = lI(0x14ab)),
    (kM[lI(0x27b)] = lI(0x1612)),
    (kM[lI(0x11d2)] = lI(0x32a)),
    (kM[lI(0x597)] = lI(0xe47)),
    (kM[lI(0x683)] = lI(0xdeb)),
    (kM[lI(0x376)] =
      "minecraft:element_47"),
    (kM[lI(0x998)] = lI(0xa85)),
    (kM[lI(0xc5f)] = lI(0x598)),
    (kM[lI(0xf7d)] =
      "minecraft:element_5"),
    (kM[lI(0x1705)] = lI(0x1163)),
    (kM[lI(0x184c)] = lI(0x88c)),
    (kM["Element52"] = lI(0x127a)),
    (kM[lI(0xfce)] = lI(0x856)),
    (kM[lI(0x1386)] = lI(0xa46)),
    (kM[lI(0x968)] =
      "minecraft:element_55"),
    (kM[lI(0x1773)] = lI(0x1152)),
    (kM[lI(0xa8e)] = lI(0x1744)),
    (kM["Element58"] = lI(0x15cd)),
    (kM[lI(0x74d)] = lI(0x889)),
    (kM[lI(0x1914)] = lI(0x999)),
    (kM[lI(0x167a)] =
      "minecraft:element_60"),
    (kM[lI(0x91a)] =
      "minecraft:element_61"),
    (kM[lI(0x101f)] =
      "minecraft:element_62"),
    (kM[lI(0x4b2)] = lI(0x901)),
    (kM[lI(0x132d)] =
      "minecraft:element_64"),
    (kM["Element65"] = lI(0x13a7)),
    (kM[lI(0x16aa)] = lI(0x131d)),
    (kM[lI(0x2a9)] = lI(0x725)),
    (kM[lI(0xedc)] = lI(0x2d2)),
    (kM["Element69"] = lI(0x10d2)),
    (kM["Element7"] =
      "minecraft:element_7"),
    (kM["Element70"] = lI(0x103b)),
    (kM[lI(0x2ef)] = lI(0x15c5)),
    (kM[lI(0xb0c)] = lI(0x143c)),
    (kM[lI(0x1407)] =
      "minecraft:element_73"),
    (kM[lI(0xc7c)] =
      "minecraft:element_74"),
    (kM[lI(0x9e2)] = lI(0x5f2)),
    (kM["Element76"] =
      "minecraft:element_76"),
    (kM["Element77"] = lI(0x4c6)),
    (kM["Element78"] =
      "minecraft:element_78"),
    (kM["Element79"] = lI(0x10ee)),
    (kM[lI(0xe10)] = lI(0xaf7)),
    (kM[lI(0x15f5)] = lI(0x91c)),
    (kM["Element81"] = lI(0x886)),
    (kM[lI(0x17f3)] = lI(0x1401)),
    (kM[lI(0x8e9)] = lI(0x18dc)),
    (kM["Element84"] = lI(0xc67)),
    (kM[lI(0x7ab)] = lI(0x1653)),
    (kM[lI(0x3cf)] = lI(0x473)),
    (kM[lI(0x17eb)] =
      "minecraft:element_87"),
    (kM[lI(0x18eb)] = lI(0x1259)),
    (kM[lI(0x9b1)] = lI(0x585)),
    (kM[lI(0x463)] =
      "minecraft:element_9"),
    (kM["Element90"] = lI(0xcf5)),
    (kM[lI(0x11c9)] = lI(0x1642)),
    (kM[lI(0x16f4)] = lI(0x6c1)),
    (kM[lI(0x96f)] = lI(0x117d)),
    (kM[lI(0x6ac)] = lI(0x29b)),
    (kM[lI(0x1b0)] = lI(0xb38)),
    (kM[lI(0x73c)] = lI(0x163a)),
    (kM["Element97"] = lI(0x56e)),
    (kM[lI(0x182d)] =
      "minecraft:element_98"),
    (kM[lI(0x10e7)] = lI(0x7af)),
    (kM[lI(0x14a7)] = lI(0x15a7)),
    (kM[lI(0x1440)] = lI(0x997)),
    (kM[lI(0x11b1)] = lI(0x131f)),
    (kM[lI(0xaec)] = lI(0x1272)),
    (kM[lI(0x5eb)] = lI(0x4fc)),
    (kM["EndBricks"] = lI(0xeaa)),
    (kM[lI(0xcff)] = lI(0xff0)),
    (kM[lI(0xdcc)] = lI(0x9a6)),
    (kM[lI(0x914)] = lI(0x7ca)),
    (kM["EndStone"] =
      "minecraft:end_stone"),
    (kM[lI(0x528)] = lI(0x1764)),
    (kM[lI(0x178b)] = lI(0x83c)),
    (kM[lI(0x31e)] = lI(0xc46)),
    (kM[lI(0x8a7)] = lI(0x876)),
    (kM[
      "ExposedChiseledCopper"
    ] = lI(0x1206)),
    (kM["ExposedCopper"] = lI(0x176c)),
    (kM[lI(0xb6b)] = lI(0x7b2)),
    (kM[lI(0x95f)] = lI(0x873)),
    (kM[lI(0xf51)] = lI(0x28c)),
    (kM[
      "ExposedCopperChest"
    ] = lI(0xb8b)),
    (kM[lI(0x1674)] =
      "minecraft:exposed_copper_door"),
    (kM[lI(0x161e)] = lI(0xbac)),
    (kM[lI(0x60d)] = lI(0x81e)),
    (kM[lI(0xfc4)] = lI(0x14b0)),
    (kM[lI(0x17c9)] = lI(0xb6d)),
    (kM["ExposedCutCopper"] =
      lI(0x8a9)),
    (kM[
      "ExposedCutCopperSlab"
    ] = lI(0x1902)),
    (kM[
      "ExposedCutCopperStairs"
    ] = lI(0xa69)),
    (kM[lI(0x865)] = lI(0x4dc)),
    (kM[
      "ExposedLightningRod"
    ] = lI(0x1603)),
    (kM[lI(0x42c)] =
      "minecraft:farmland"),
    (kM[lI(0x129b)] =
      "minecraft:fence_gate"),
    (kM["Fern"] = lI(0xf52)),
    (kM[lI(0x60f)] = lI(0x93f)),
    (kM[lI(0x1881)] = lI(0xef3)),
    (kM[lI(0x139d)] = lI(0xfe3)),
    (kM[lI(0x305)] = lI(0xd37)),
    (kM["FireCoralWallFan"] =
      lI(0x12e0)),
    (kM[lI(0x15ed)] =
      "minecraft:firefly_bush"),
    (kM[lI(0x1329)] = lI(0xf30)),
    (kM[lI(0x4d1)] =
      "minecraft:flower_pot"),
    (kM[lI(0x1061)] =
      "minecraft:flowering_azalea"),
    (kM[lI(0x352)] = lI(0xbcf)),
    (kM[lI(0x333)] = lI(0x464)),
    (kM[lI(0xf7a)] = lI(0x1436)),
    (kM[lI(0x68b)] =
      "minecraft:frog_spawn"),
    (kM[lI(0xe99)] = lI(0xfca)),
    (kM[lI(0x17a)] = lI(0x10d5)),
    (kM["GildedBlackstone"] =
      lI(0xa67)),
    (kM["Glass"] = lI(0x153d)),
    (kM[lI(0x78b)] = lI(0xe54)),
    (kM["GlowFrame"] =
      "minecraft:glow_frame"),
    (kM[lI(0x939)] = lI(0x872)),
    (kM[lI(0xae9)] =
      "minecraft:glowstone"),
    (kM[lI(0x5f0)] = lI(0x818)),
    (kM[lI(0xdc6)] = lI(0x1816)),
    (kM[lI(0x123d)] = lI(0x1031)),
    (kM[lI(0x556)] = lI(0xb1a)),
    (kM[lI(0x955)] = lI(0x318)),
    (kM[lI(0x921)] = lI(0x6ae)),
    (kM["GraniteSlab"] =
      "minecraft:granite_slab"),
    (kM[lI(0x2e7)] =
      "minecraft:granite_stairs"),
    (kM[lI(0x72c)] = lI(0x13aa)),
    (kM[lI(0x14f5)] =
      "minecraft:grass_block"),
    (kM["GrassPath"] = lI(0x2a3)),
    (kM[lI(0x1933)] = lI(0x1555)),
    (kM[lI(0xccc)] = lI(0xfdb)),
    (kM[lI(0x5e9)] = lI(0x7e8)),
    (kM["GrayCarpet"] =
      "minecraft:gray_carpet"),
    (kM[lI(0xd14)] = lI(0x119f)),
    (kM[lI(0x232)] =
      "minecraft:gray_concrete_powder"),
    (kM[
      "GrayGlazedTerracotta"
    ] = lI(0x163d)),
    (kM[lI(0x163)] = lI(0xe66)),
    (kM[lI(0x12f5)] = lI(0x157a)),
    (kM[lI(0x16e5)] = lI(0x806)),
    (kM[lI(0x1584)] =
      "minecraft:gray_terracotta"),
    (kM[lI(0x620)] = lI(0x1283)),
    (kM[lI(0x2c6)] = lI(0x11fc)),
    (kM["GreenCandleCake"] =
      lI(0xf33)),
    (kM[lI(0xd05)] = lI(0x18f2)),
    (kM[lI(0x804)] =
      "minecraft:green_concrete"),
    (kM[lI(0x1785)] = lI(0x12c7)),
    (kM[
      "GreenGlazedTerracotta"
    ] =
      "minecraft:green_glazed_terracotta"),
    (kM["GreenShulkerBox"] =
      lI(0x8ff)),
    (kM[lI(0xa62)] = lI(0x1138)),
    (kM[lI(0xddc)] = lI(0x1815)),
    (kM[lI(0x192f)] =
      "minecraft:green_terracotta"),
    (kM[lI(0xe64)] = lI(0x180)),
    (kM["Grindstone"] = lI(0x63d)),
    (kM[lI(0x1ec)] = lI(0x1d7)),
    (kM[
      "HardBlackStainedGlass"
    ] = lI(0x18af)),
    (kM[lI(0xd43)] = lI(0xdea)),
    (kM[lI(0x125b)] =
      "minecraft:hard_blue_stained_glass"),
    (kM[lI(0x820)] = lI(0x1593)),
    (kM[lI(0x763)] = lI(0x1348)),
    (kM[
      "HardBrownStainedGlassPane"
    ] = lI(0xe5f)),
    (kM[lI(0x990)] =
      "minecraft:hard_cyan_stained_glass"),
    (kM[
      "HardCyanStainedGlassPane"
    ] = lI(0xfc5)),
    (kM[lI(0xf7b)] = lI(0x1709)),
    (kM[lI(0xc11)] = lI(0x572)),
    (kM[lI(0xbd9)] =
      "minecraft:hard_gray_stained_glass"),
    (kM[lI(0x94c)] = lI(0x1472)),
    (kM[lI(0x1540)] =
      "minecraft:hard_green_stained_glass"),
    (kM[lI(0x1323)] =
      "minecraft:hard_green_stained_glass_pane"),
    (kM[lI(0x1720)] = lI(0x1479)),
    (kM[lI(0x1628)] = lI(0x81f)),
    (kM[lI(0x15e0)] = lI(0x107f)),
    (kM[lI(0x134f)] =
      "minecraft:hard_light_gray_stained_glass_pane"),
    (kM[lI(0xc89)] =
      "minecraft:hard_lime_stained_glass"),
    (kM[lI(0x677)] =
      "minecraft:hard_lime_stained_glass_pane"),
    (kM[lI(0x9a7)] = lI(0xb67)),
    (kM[lI(0xfff)] = lI(0x176b)),
    (kM[
      "HardOrangeStainedGlass"
    ] =
      "minecraft:hard_orange_stained_glass"),
    (kM[lI(0x1562)] =
      "minecraft:hard_orange_stained_glass_pane"),
    (kM[
      "HardPinkStainedGlass"
    ] =
      "minecraft:hard_pink_stained_glass"),
    (kM[
      "HardPinkStainedGlassPane"
    ] = lI(0x9d2)),
    (kM[lI(0x13e9)] = lI(0x2e1)),
    (kM[
      "HardPurpleStainedGlassPane"
    ] = lI(0xc98)),
    (kM[lI(0x14a4)] = lI(0x153c)),
    (kM[lI(0xd24)] = lI(0xb54)),
    (kM[lI(0x641)] = lI(0x491)),
    (kM[lI(0x8ea)] = lI(0x1164)),
    (kM[
      "HardYellowStainedGlass"
    ] = lI(0x9e3)),
    (kM[lI(0x1379)] = lI(0x162c)),
    (kM[lI(0x3fe)] = lI(0x3cd)),
    (kM[lI(0xe70)] = lI(0x9cb)),
    (kM["HeavyCore"] = lI(0x153e)),
    (kM[lI(0xe8e)] = lI(0xeb2)),
    (kM["HoneyBlock"] = lI(0x106e)),
    (kM["HoneycombBlock"] =
      lI(0xa74)),
    (kM["Hopper"] = lI(0x14dc)),
    (kM["HornCoral"] = lI(0x158b)),
    (kM[lI(0x6cc)] = lI(0x1736)),
    (kM[lI(0x1438)] = lI(0xde6)),
    (kM[lI(0x4d6)] = lI(0x12fe)),
    (kM["Ice"] = lI(0x123f)),
    (kM[lI(0x93c)] =
      "minecraft:infested_chiseled_stone_bricks"),
    (kM[lI(0x47f)] = lI(0x492)),
    (kM[lI(0xa43)] = lI(0x63c)),
    (kM[
      "InfestedDeepslate"
    ] =
      "minecraft:infested_deepslate"),
    (kM[lI(0xce9)] = lI(0xbff)),
    (kM[lI(0x1149)] = lI(0x12f7)),
    (kM[lI(0x171d)] = lI(0x971)),
    (kM[lI(0x18e3)] = lI(0x603)),
    (kM[lI(0x1373)] =
      "minecraft:iron_block"),
    (kM[lI(0x3c2)] =
      "minecraft:iron_chain"),
    (kM["IronDoor"] = lI(0x138f)),
    (kM[lI(0x1568)] = lI(0x1250)),
    (kM[lI(0xb32)] = lI(0xe24)),
    (kM[lI(0x49c)] = lI(0xd2e)),
    (kM[lI(0x166b)] = lI(0x1a1)),
    (kM[lI(0x11f6)] = lI(0x1548)),
    (kM["JungleDoor"] =
      "minecraft:jungle_door"),
    (kM["JungleDoubleSlab"] =
      "minecraft:jungle_double_slab"),
    (kM[lI(0xa00)] = lI(0x15a1)),
    (kM["JungleFenceGate"] =
      "minecraft:jungle_fence_gate"),
    (kM[lI(0x15a4)] = lI(0x17e)),
    (kM[lI(0xb26)] = lI(0xe9a)),
    (kM[lI(0xcee)] = lI(0xa84)),
    (kM[lI(0x2d4)] = lI(0xfbf)),
    (kM[lI(0x79c)] =
      "minecraft:jungle_pressure_plate"),
    (kM[lI(0x1873)] = lI(0xda2)),
    (kM[lI(0x1173)] = lI(0x10e5)),
    (kM["JungleSlab"] = lI(0x347)),
    (kM[lI(0x1814)] = lI(0xbe1)),
    (kM[lI(0x7e5)] = lI(0x776)),
    (kM[lI(0xbb6)] = lI(0x700)),
    (kM[lI(0x202)] = lI(0x12a6)),
    (kM[lI(0x15ff)] = lI(0x851)),
    (kM[lI(0x317)] = lI(0x1a2)),
    (kM[lI(0xb5b)] = lI(0x15df)),
    (kM[lI(0x14f9)] =
      "minecraft:ladder"),
    (kM[lI(0x16bc)] = lI(0x5cd)),
    (kM["LapisBlock"] = lI(0x316)),
    (kM[lI(0x1731)] =
      "minecraft:lapis_ore"),
    (kM[lI(0x9a3)] = lI(0x1190)),
    (kM["LargeFern"] =
      "minecraft:large_fern"),
    (kM[lI(0xffe)] = lI(0x51f)),
    (kM[lI(0x75d)] = lI(0xe3a)),
    (kM["Lectern"] = lI(0x2c5)),
    (kM["Lever"] =
      "minecraft:lever"),
    (kM[lI(0x2e4)] = lI(0x17a0)),
    (kM["LightBlock1"] = lI(0x496)),
    (kM[lI(0x3f4)] = lI(0x1f2)),
    (kM["LightBlock11"] = lI(0x12c6)),
    (kM[lI(0x60e)] =
      "minecraft:light_block_12"),
    (kM[lI(0x63a)] = lI(0xca5)),
    (kM[lI(0x189d)] =
      "minecraft:light_block_14"),
    (kM[lI(0x1cc)] =
      "minecraft:light_block_15"),
    (kM["LightBlock2"] = lI(0xa99)),
    (kM[lI(0xf0d)] = lI(0xda5)),
    (kM["LightBlock4"] = lI(0x99e)),
    (kM[lI(0x12ff)] = lI(0x594)),
    (kM[lI(0x398)] = lI(0x821)),
    (kM["LightBlock7"] = lI(0x81a)),
    (kM[lI(0x18c2)] = lI(0x18ed)),
    (kM[lI(0x36c)] =
      "minecraft:light_block_9"),
    (kM["LightBlueCandle"] =
      lI(0x234)),
    (kM[lI(0xd8c)] = lI(0x79f)),
    (kM["LightBlueCarpet"] =
      lI(0xdef)),
    (kM[
      "LightBlueConcrete"
    ] = lI(0x14d6)),
    (kM[lI(0x289)] =
      "minecraft:light_blue_concrete_powder"),
    (kM[lI(0x1495)] = lI(0x15b8)),
    (kM[lI(0xf99)] =
      "minecraft:light_blue_shulker_box"),
    (kM[
      "LightBlueStainedGlass"
    ] = lI(0x325)),
    (kM[lI(0xfd4)] = lI(0x949)),
    (kM[lI(0x570)] =
      "minecraft:light_blue_terracotta"),
    (kM[lI(0xb3d)] =
      "minecraft:light_blue_wool"),
    (kM[lI(0x1828)] = lI(0xeae)),
    (kM[
      "LightGrayCandleCake"
    ] = lI(0x655)),
    (kM[lI(0xb71)] = lI(0x124f)),
    (kM[lI(0x736)] = lI(0x102e)),
    (kM[
      "LightGrayConcretePowder"
    ] = lI(0x1427)),
    (kM[lI(0xeac)] = lI(0x842)),
    (kM[
      "LightGrayStainedGlass"
    ] = lI(0x148a)),
    (kM[lI(0x14a0)] = lI(0x729)),
    (kM[lI(0xd22)] = lI(0x1357)),
    (kM[lI(0x8da)] = lI(0x179a)),
    (kM[lI(0x1489)] = lI(0x37e)),
    (kM[lI(0xaaf)] = lI(0xa37)),
    (kM[lI(0x1756)] = lI(0xa65)),
    (kM[lI(0xcd1)] = lI(0x7f1)),
    (kM[lI(0x13c8)] = lI(0x2fc)),
    (kM[lI(0x1034)] =
      "minecraft:lime_candle_cake"),
    (kM[lI(0x256)] = lI(0x8c8)),
    (kM["LimeConcrete"] = lI(0xa1e)),
    (kM[lI(0x16dc)] = lI(0xdc1)),
    (kM[
      "LimeGlazedTerracotta"
    ] = lI(0x13ab)),
    (kM["LimeShulkerBox"] =
      lI(0x2c7)),
    (kM[lI(0x514)] = lI(0x1047)),
    (kM[lI(0x338)] = lI(0xb1d)),
    (kM["LimeTerracotta"] =
      "minecraft:lime_terracotta"),
    (kM[lI(0x714)] =
      "minecraft:lime_wool"),
    (kM[lI(0x75f)] = lI(0x157c)),
    (kM[lI(0xe0d)] = lI(0x1817)),
    (kM[lI(0x18e7)] = lI(0x44e)),
    (kM["LitPumpkin"] = lI(0xe7a)),
    (kM[lI(0xad5)] = lI(0x175d)),
    (kM[lI(0x566)] = lI(0x716)),
    (kM[lI(0xd1f)] =
      "minecraft:lit_smoker"),
    (kM[lI(0x13f1)] = lI(0x16d6)),
    (kM[lI(0x78c)] =
      "minecraft:loom"),
    (kM[lI(0x125c)] =
      "minecraft:magenta_candle"),
    (kM[lI(0x1772)] = lI(0x1019)),
    (kM[lI(0xd33)] =
      "minecraft:magenta_carpet"),
    (kM[lI(0x190b)] = lI(0xf67)),
    (kM[lI(0x176f)] = lI(0x1488)),
    (kM[
      "MagentaGlazedTerracotta"
    ] = lI(0xd3b)),
    (kM[
      "MagentaShulkerBox"
    ] = lI(0x871)),
    (kM[lI(0x1608)] =
      "minecraft:magenta_stained_glass"),
    (kM[lI(0x61b)] =
      "minecraft:magenta_stained_glass_pane"),
    (kM[
      "MagentaTerracotta"
    ] = lI(0xd19)),
    (kM["MagentaWool"] = lI(0x6f6)),
    (kM[lI(0x18cc)] = lI(0xe27)),
    (kM[lI(0x17a2)] = lI(0x67f)),
    (kM["MangroveDoor"] = lI(0x581)),
    (kM[lI(0x17e9)] = lI(0xe33)),
    (kM["MangroveFence"] =
      "minecraft:mangrove_fence"),
    (kM[lI(0xd73)] =
      "minecraft:mangrove_fence_gate"),
    (kM[lI(0x15f3)] = lI(0xdfc)),
    (kM[lI(0xf5f)] = lI(0xee3)),
    (kM["MangroveLog"] =
      "minecraft:mangrove_log"),
    (kM[lI(0x957)] = lI(0x1899)),
    (kM[lI(0xa38)] = lI(0x18da)),
    (kM[lI(0x14c6)] =
      "minecraft:mangrove_propagule"),
    (kM[lI(0x605)] =
      "minecraft:mangrove_roots"),
    (kM[lI(0xe56)] = lI(0x744)),
    (kM["MangroveSlab"] =
      "minecraft:mangrove_slab"),
    (kM[lI(0xb60)] = lI(0x7fc)),
    (kM[
      "MangroveStandingSign"
    ] = lI(0x92e)),
    (kM[lI(0x3c6)] = lI(0x79e)),
    (kM[lI(0x7e3)] = lI(0x12a3)),
    (kM[lI(0x9ec)] = lI(0x137f)),
    (kM[lI(0x1c9)] = lI(0x15c9)),
    (kM[lI(0x192d)] = lI(0x132a)),
    (kM[lI(0x1850)] = lI(0x1358)),
    (kM[lI(0x12bc)] = lI(0x5e7)),
    (kM["MobSpawner"] = lI(0x1625)),
    (kM["MossBlock"] =
      "minecraft:moss_block"),
    (kM[lI(0x2cf)] =
      "minecraft:moss_carpet"),
    (kM[lI(0xb96)] = lI(0x1c3)),
    (kM[lI(0x4d5)] = lI(0x1699)),
    (kM[
      "MossyCobblestoneSlab"
    ] = lI(0x2fd)),
    (kM[lI(0x47a)] = lI(0x667)),
    (kM[lI(0x1054)] =
      "minecraft:mossy_cobblestone_wall"),
    (kM[lI(0xd1e)] = lI(0x13fc)),
    (kM[lI(0x6fc)] = lI(0x8cc)),
    (kM[lI(0xd04)] =
      "minecraft:mossy_stone_brick_stairs"),
    (kM[lI(0x1503)] = lI(0xd91)),
    (kM[lI(0x372)] = lI(0x183d)),
    (kM[lI(0xc93)] = "minecraft:mud"),
    (kM[lI(0x1702)] =
      "minecraft:mud_brick_double_slab"),
    (kM[lI(0x16ab)] = lI(0x1086)),
    (kM[lI(0x171c)] = lI(0xe6d)),
    (kM["MudBrickWall"] = lI(0x1072)),
    (kM["MudBricks"] = lI(0xba3)),
    (kM[lI(0x8ae)] =
      "minecraft:muddy_mangrove_roots"),
    (kM["MushroomStem"] = lI(0x14f4)),
    (kM[lI(0x5a8)] = lI(0x13dd)),
    (kM[lI(0x449)] = lI(0x51e)),
    (kM[
      "NetherBrickDoubleSlab"
    ] = lI(0x119e)),
    (kM[lI(0x90e)] = lI(0x950)),
    (kM[lI(0xa41)] = lI(0xaad)),
    (kM[lI(0xd58)] = lI(0xa54)),
    (kM[lI(0xb95)] = lI(0x14de)),
    (kM[lI(0x1514)] = lI(0x2c3)),
    (kM[lI(0xcd3)] = lI(0x2dc)),
    (kM["NetherWart"] = lI(0x13e7)),
    (kM["NetherWartBlock"] =
      "minecraft:nether_wart_block"),
    (kM[lI(0x15be)] = lI(0xc44)),
    (kM[lI(0x5d8)] = lI(0xd1c)),
    (kM[lI(0x11e5)] = lI(0x962)),
    (kM[lI(0x7e0)] = lI(0x15c2)),
    (kM[
      "NormalStoneStairs"
    ] = lI(0x836)),
    (kM[lI(0x5e1)] = lI(0xc41)),
    (kM[lI(0x1657)] =
      "minecraft:oak_double_slab"),
    (kM["OakFence"] = lI(0xe28)),
    (kM[lI(0x109e)] =
      "minecraft:oak_hanging_sign"),
    (kM[lI(0x486)] = lI(0x10e9)),
    (kM[lI(0x12e1)] = lI(0x146c)),
    (kM["OakPlanks"] =
      "minecraft:oak_planks"),
    (kM[lI(0x129d)] = lI(0xca0)),
    (kM[lI(0x1874)] = lI(0x1464)),
    (kM[lI(0x77e)] =
      "minecraft:oak_slab"),
    (kM[lI(0x105a)] = lI(0xb59)),
    (kM["OakWood"] = lI(0x67c)),
    (kM["Observer"] = lI(0x1273)),
    (kM[lI(0xd50)] = lI(0xc94)),
    (kM[lI(0xc3c)] = lI(0x11cf)),
    (kM["OpenEyeblossom"] =
      lI(0x17d1)),
    (kM[lI(0x899)] = lI(0x849)),
    (kM[lI(0x10a7)] = lI(0x7f2)),
    (kM[lI(0xaee)] = lI(0x1266)),
    (kM[lI(0x10e1)] = lI(0x64d)),
    (kM[
      "OrangeConcretePowder"
    ] = lI(0x4d8)),
    (kM[lI(0xb57)] = lI(0x1416)),
    (kM[lI(0x1870)] = lI(0xb62)),
    (kM[
      "OrangeStainedGlass"
    ] = lI(0xd75)),
    (kM[lI(0x128b)] = lI(0xff2)),
    (kM[lI(0x967)] = lI(0x42e)),
    (kM[lI(0x4e9)] = lI(0x2a6)),
    (kM["OrangeWool"] = lI(0x1334)),
    (kM[lI(0x1455)] = lI(0x1676)),
    (kM[lI(0x1831)] =
      "minecraft:oxidized_chiseled_copper"),
    (kM[lI(0xf40)] = lI(0x1494)),
    (kM[
      "OxidizedCopperBars"
    ] = lI(0xbab)),
    (kM[lI(0x55e)] = lI(0x732)),
    (kM[lI(0x887)] = lI(0xaef)),
    (kM[lI(0x175)] = lI(0x114b)),
    (kM[
      "OxidizedCopperDoor"
    ] =
      "minecraft:oxidized_copper_door"),
    (kM[lI(0xcd6)] =
      "minecraft:oxidized_copper_golem_statue"),
    (kM[lI(0x7bd)] = lI(0xb97)),
    (kM[
      "OxidizedCopperLantern"
    ] =
      "minecraft:oxidized_copper_lantern"),
    (kM[lI(0x1748)] =
      "minecraft:oxidized_copper_trapdoor"),
    (kM[
      "OxidizedCutCopper"
    ] = lI(0x1b7)),
    (kM[
      "OxidizedCutCopperSlab"
    ] =
      "minecraft:oxidized_cut_copper_slab"),
    (kM[lI(0x1633)] =
      "minecraft:oxidized_cut_copper_stairs"),
    (kM[
      "OxidizedDoubleCutCopperSlab"
    ] = lI(0x16d)),
    (kM[
      "OxidizedLightningRod"
    ] = lI(0x89b)),
    (kM[lI(0x388)] = lI(0xfe0)),
    (kM[lI(0x13ba)] =
      "minecraft:packed_mud"),
    (kM[lI(0xf8d)] = lI(0x146b)),
    (kM[lI(0x11b3)] = lI(0x8e4)),
    (kM[lI(0x639)] = lI(0x4c9)),
    (kM[lI(0x180b)] = lI(0x6d1)),
    (kM[lI(0x1318)] =
      "minecraft:pale_oak_door"),
    (kM[lI(0xce0)] =
      "minecraft:pale_oak_double_slab"),
    (kM[lI(0xa27)] = lI(0x11a5)),
    (kM[lI(0x55f)] = lI(0x17c6)),
    (kM[
      "PaleOakHangingSign"
    ] = lI(0x1004)),
    (kM[lI(0x78a)] = lI(0xc18)),
    (kM[lI(0x1656)] = lI(0xc33)),
    (kM[lI(0x1277)] = lI(0x160d)),
    (kM[
      "PaleOakPressurePlate"
    ] = lI(0x1462)),
    (kM[lI(0x171e)] = lI(0x1383)),
    (kM[lI(0xb7c)] = lI(0x642)),
    (kM[lI(0x881)] = lI(0xca2)),
    (kM[lI(0x13eb)] = lI(0x5ae)),
    (kM[lI(0x5d9)] = lI(0x1635)),
    (kM[lI(0x858)] = lI(0x1824)),
    (kM[lI(0xea0)] =
      "minecraft:pale_oak_wall_sign"),
    (kM[lI(0x565)] = lI(0xd48)),
    (kM[lI(0x93d)] =
      "minecraft:pearlescent_froglight"),
    (kM[lI(0x1511)] = lI(0xdf3)),
    (kM[lI(0x18a8)] =
      "minecraft:petrified_oak_double_slab"),
    (kM["PetrifiedOakSlab"] =
      lI(0x862)),
    (kM["PiglinHead"] = lI(0x43e)),
    (kM["PinkCandle"] = lI(0x1879)),
    (kM[lI(0x36d)] = lI(0x9f7)),
    (kM[lI(0x6d4)] =
      "minecraft:pink_carpet"),
    (kM[lI(0x15ca)] =
      "minecraft:pink_concrete"),
    (kM[lI(0x1845)] = lI(0x13e8)),
    (kM[lI(0x14a6)] = lI(0x173)),
    (kM[lI(0xa9a)] = lI(0xcc1)),
    (kM[lI(0x1fd)] =
      "minecraft:pink_shulker_box"),
    (kM[lI(0x5ef)] = lI(0x1932)),
    (kM[lI(0xeb3)] = lI(0x9ba)),
    (kM[lI(0x7b3)] =
      "minecraft:pink_terracotta"),
    (kM[lI(0x13de)] = lI(0x762)),
    (kM["PinkWool"] = lI(0xc71)),
    (kM["Piston"] = lI(0xb00)),
    (kM[lI(0x1860)] = lI(0x96b)),
    (kM[lI(0x1550)] = lI(0xbb2)),
    (kM[lI(0xc1e)] = lI(0xfb5)),
    (kM[lI(0xd10)] = lI(0x551)),
    (kM["Podzol"] = lI(0x1325)),
    (kM["PointedDripstone"] =
      "minecraft:pointed_dripstone"),
    (kM[lI(0x299)] = lI(0x3a5)),
    (kM[lI(0x7ac)] = lI(0x10f9)),
    (kM[lI(0x1521)] = lI(0x1006)),
    (kM[
      "PolishedAndesiteStairs"
    ] =
      "minecraft:polished_andesite_stairs"),
    (kM["PolishedBasalt"] =
      lI(0x64b)),
    (kM[lI(0x753)] = lI(0x1067)),
    (kM[lI(0x9a9)] = lI(0x1368)),
    (kM[lI(0x17b2)] = lI(0x167c)),
    (kM[lI(0x178d)] = lI(0x6e3)),
    (kM[lI(0x1668)] = lI(0x139a)),
    (kM[lI(0xbfe)] = lI(0x2c9)),
    (kM[lI(0x7da)] =
      "minecraft:polished_blackstone_button"),
    (kM[lI(0x2ea)] = lI(0x5b6)),
    (kM[
      "PolishedBlackstonePressurePlate"
    ] = lI(0x9d6)),
    (kM[lI(0x88a)] = lI(0x429)),
    (kM[lI(0x9f0)] = lI(0x116b)),
    (kM[lI(0xbee)] =
      "minecraft:polished_blackstone_wall"),
    (kM[lI(0x163e)] =
      "minecraft:polished_deepslate"),
    (kM[lI(0x1700)] =
      "minecraft:polished_deepslate_double_slab"),
    (kM[lI(0x112d)] = lI(0x1404)),
    (kM[lI(0x1211)] = lI(0xae8)),
    (kM[lI(0x11d8)] =
      "minecraft:polished_deepslate_wall"),
    (kM[lI(0x5f1)] = lI(0x45d)),
    (kM[lI(0x8d1)] = lI(0x5b5)),
    (kM[lI(0x16bf)] =
      "minecraft:polished_diorite_slab"),
    (kM[lI(0xe4b)] = lI(0xa2e)),
    (kM[lI(0x1802)] = lI(0xa64)),
    (kM[lI(0x296)] = lI(0x8ac)),
    (kM[
      "PolishedGraniteSlab"
    ] = lI(0x1199)),
    (kM[lI(0x2b7)] =
      "minecraft:polished_granite_stairs"),
    (kM["PolishedTuff"] = lI(0xd6c)),
    (kM[
      "PolishedTuffDoubleSlab"
    ] =
      "minecraft:polished_tuff_double_slab"),
    (kM[lI(0x1755)] = lI(0x1120)),
    (kM[lI(0x69c)] = lI(0x9e7)),
    (kM[lI(0x191b)] = lI(0xc1b)),
    (kM[lI(0x15bb)] =
      "minecraft:poppy"),
    (kM[lI(0x18d6)] = lI(0xc2d)),
    (kM[lI(0xbdb)] =
      "minecraft:potatoes"),
    (kM[lI(0x51d)] = lI(0xb83)),
    (kM[
      "PoweredComparator"
    ] = lI(0x169f)),
    (kM[lI(0x857)] =
      "minecraft:powered_repeater"),
    (kM[lI(0x915)] =
      "minecraft:prismarine"),
    (kM[lI(0x27e)] = lI(0x15dd)),
    (kM[lI(0x4bc)] = lI(0x24a)),
    (kM[lI(0x13d6)] = lI(0x366)),
    (kM[lI(0x11cd)] = lI(0xc84)),
    (kM[lI(0xc64)] = lI(0xafa)),
    (kM[lI(0xe0f)] =
      "minecraft:prismarine_slab"),
    (kM[lI(0xa55)] = lI(0xf7f)),
    (kM[lI(0xd3e)] = lI(0xbf1)),
    (kM["Pumpkin"] = lI(0x12e8)),
    (kM[lI(0x1565)] = lI(0x26f)),
    (kM[lI(0x17aa)] = lI(0xc37)),
    (kM[lI(0x16eb)] = lI(0x1471)),
    (kM[lI(0xdc9)] = lI(0x80c)),
    (kM["PurpleConcrete"] =
      lI(0x589)),
    (kM[lI(0x160a)] = lI(0x1492)),
    (kM[lI(0xfeb)] = lI(0xd94)),
    (kM[lI(0x1630)] = lI(0x631)),
    (kM[lI(0x1590)] =
      "minecraft:purple_stained_glass"),
    (kM[lI(0x650)] = lI(0x6ef)),
    (kM[lI(0x176)] = lI(0x3ae)),
    (kM[lI(0x7ba)] = lI(0xa17)),
    (kM[lI(0x177d)] =
      "minecraft:purpur_block"),
    (kM[lI(0x9e6)] = lI(0x19d)),
    (kM["PurpurPillar"] =
      "minecraft:purpur_pillar"),
    (kM[lI(0x10bb)] = lI(0xe98)),
    (kM[lI(0x131c)] =
      "minecraft:purpur_stairs"),
    (kM[lI(0xae2)] = lI(0xe40)),
    (kM[lI(0x16e3)] = lI(0x56b)),
    (kM[lI(0x175c)] =
      "minecraft:quartz_double_slab"),
    (kM[lI(0x795)] = lI(0x53d)),
    (kM[lI(0x16e2)] = lI(0x8b7)),
    (kM[lI(0x2b3)] = lI(0xee0)),
    (kM["QuartzStairs"] =
      "minecraft:quartz_stairs"),
    (kM["Rail"] = lI(0x187c)),
    (kM[lI(0xd6a)] =
      "minecraft:raw_copper_block"),
    (kM[lI(0x14e2)] = lI(0x20b)),
    (kM[lI(0x37d)] = lI(0xe2f)),
    (kM[lI(0xde0)] = lI(0x183b)),
    (kM["RedCandleCake"] = lI(0xbc1)),
    (kM[lI(0x2f9)] = lI(0x14c7)),
    (kM[lI(0xfc0)] =
      "minecraft:red_concrete"),
    (kM[
      "RedConcretePowder"
    ] =
      "minecraft:red_concrete_powder"),
    (kM[lI(0x11da)] = lI(0x12f6)),
    (kM[lI(0xc62)] =
      "minecraft:red_mushroom"),
    (kM[lI(0xfc6)] = lI(0xf70)),
    (kM[lI(0x4fa)] =
      "minecraft:red_nether_brick"),
    (kM[lI(0x130a)] = lI(0xc6c)),
    (kM[lI(0xfab)] = lI(0x100a)),
    (kM[lI(0x103a)] =
      "minecraft:red_nether_brick_stairs"),
    (kM[lI(0x16a)] = lI(0xcb2)),
    (kM[lI(0x10c7)] = lI(0x3d2)),
    (kM[lI(0x1157)] = lI(0x719)),
    (kM[lI(0x7ef)] = lI(0x128f)),
    (kM["RedSandstoneSlab"] =
      lI(0x371)),
    (kM[
      "RedSandstoneStairs"
    ] = lI(0x2b6)),
    (kM["RedSandstoneWall"] =
      "minecraft:red_sandstone_wall"),
    (kM[lI(0x1515)] = lI(0x176e)),
    (kM[lI(0x70c)] = lI(0xe77)),
    (kM[lI(0xbb5)] =
      "minecraft:red_stained_glass_pane"),
    (kM[lI(0xfdf)] = lI(0x16fb)),
    (kM[lI(0x16af)] = lI(0xaca)),
    (kM[lI(0x38a)] =
      "minecraft:red_wool"),
    (kM[lI(0x21a)] = lI(0x1126)),
    (kM[lI(0xb1f)] = lI(0x924)),
    (kM[lI(0x6f8)] = lI(0x6c4)),
    (kM[lI(0x11c8)] = lI(0x266)),
    (kM[lI(0x1852)] = lI(0xa04)),
    (kM[lI(0x18c8)] = lI(0x15f4)),
    (kM[lI(0x45c)] = lI(0x4b3)),
    (kM[lI(0x9b8)] = lI(0x1576)),
    (kM[lI(0x3c8)] = lI(0xbeb)),
    (kM[lI(0x18a0)] =
      "minecraft:resin_brick_double_slab"),
    (kM[lI(0x14d3)] = lI(0x462)),
    (kM[lI(0x5a3)] = lI(0x19f)),
    (kM["ResinBrickWall"] =
      lI(0xbdc)),
    (kM[lI(0x9b2)] = lI(0x17d7)),
    (kM[lI(0x152a)] = lI(0x1da)),
    (kM[lI(0x988)] = lI(0x13f5)),
    (kM[lI(0x504)] = lI(0x57b)),
    (kM["Sand"] =
      "minecraft:sand"),
    (kM[lI(0x1d8)] = lI(0x1922)),
    (kM[lI(0x17a8)] =
      "minecraft:sandstone_double_slab"),
    (kM["SandstoneSlab"] = lI(0x132e)),
    (kM[lI(0xded)] = lI(0x18c)),
    (kM[lI(0x10a2)] =
      "minecraft:sandstone_wall"),
    (kM[lI(0x4be)] =
      "minecraft:scaffolding"),
    (kM[lI(0x9db)] = lI(0x86f)),
    (kM[lI(0x143e)] = lI(0x1538)),
    (kM[lI(0x741)] = lI(0x184d)),
    (kM[lI(0xdbb)] = lI(0x1e9)),
    (kM[lI(0x1729)] =
      "minecraft:sculk_vein"),
    (kM[lI(0x13e1)] = lI(0x1204)),
    (kM[lI(0x1398)] = lI(0xa59)),
    (kM[lI(0x10ab)] =
      "minecraft:seagrass"),
    (kM[lI(0x163b)] = lI(0x14e9)),
    (kM[lI(0xfcb)] = lI(0x1079)),
    (kM[lI(0x82f)] = lI(0xe72)),
    (kM[
      "SilverGlazedTerracotta"
    ] = lI(0x131b)),
    (kM[lI(0x192a)] =
      "minecraft:skeleton_skull"),
    (kM[lI(0xe09)] = lI(0x1256)),
    (kM["SmallAmethystBud"] =
      lI(0xd67)),
    (kM[lI(0x16fa)] =
      "minecraft:small_dripleaf_block"),
    (kM["SmithingTable"] = lI(0x685)),
    (kM[lI(0xdb9)] = lI(0x139c)),
    (kM[lI(0x12b1)] =
      "minecraft:smooth_basalt"),
    (kM["SmoothQuartz"] = lI(0xe00)),
    (kM[lI(0x17dc)] = lI(0xab5)),
    (kM["SmoothQuartzSlab"] =
      lI(0xdda)),
    (kM[lI(0xcdf)] =
      "minecraft:smooth_quartz_stairs"),
    (kM[
      "SmoothRedSandstone"
    ] = lI(0x3b1)),
    (kM[
      "SmoothRedSandstoneDoubleSlab"
    ] = lI(0x906)),
    (kM[lI(0x175b)] = lI(0x12c8)),
    (kM[lI(0x101d)] = lI(0x4e4)),
    (kM[lI(0x718)] = lI(0xd71)),
    (kM[
      "SmoothSandstoneDoubleSlab"
    ] = lI(0x9f2)),
    (kM[lI(0xe9b)] = lI(0x1170)),
    (kM[lI(0x109a)] = lI(0x6b5)),
    (kM[lI(0x666)] =
      "minecraft:smooth_stone"),
    (kM[lI(0x495)] = lI(0x5f8)),
    (kM["SmoothStoneSlab"] =
      lI(0xc22)),
    (kM[lI(0x1537)] =
      "minecraft:sniffer_egg"),
    (kM[lI(0x8dc)] =
      "minecraft:snow"),
    (kM["SnowLayer"] = lI(0x1745)),
    (kM[lI(0xbc0)] =
      "minecraft:soul_campfire"),
    (kM["SoulFire"] = lI(0xf80)),
    (kM[lI(0x50d)] = lI(0xd96)),
    (kM[lI(0x1835)] =
      "minecraft:soul_sand"),
    (kM[lI(0xf64)] = lI(0x159e)),
    (kM[lI(0xbe6)] = lI(0x18d7)),
    (kM["Sponge"] = lI(0x3d5)),
    (kM[lI(0x190c)] =
      "minecraft:spore_blossom"),
    (kM[lI(0x5c5)] = lI(0x172a)),
    (kM["SpruceDoor"] = lI(0x1610)),
    (kM[lI(0xcbe)] = lI(0xad9)),
    (kM["SpruceFence"] = lI(0xd7b)),
    (kM[lI(0xd3a)] = lI(0x9ff)),
    (kM[lI(0x85a)] =
      "minecraft:spruce_hanging_sign"),
    (kM["SpruceLeaves"] =
      "minecraft:spruce_leaves"),
    (kM[lI(0x138a)] = lI(0x1542)),
    (kM[lI(0xf48)] = lI(0x3b2)),
    (kM[lI(0xc42)] = lI(0x1638)),
    (kM[lI(0x116c)] = lI(0x108f)),
    (kM[lI(0xb4b)] = lI(0x41f)),
    (kM["SpruceSlab"] = lI(0xa52)),
    (kM[lI(0xfac)] = lI(0xc3b)),
    (kM[lI(0xc87)] = lI(0x1475)),
    (kM[lI(0x15d8)] = lI(0x16c0)),
    (kM["SpruceWallSign"] =
      lI(0x125e)),
    (kM["SpruceWood"] = lI(0x4b5)),
    (kM[lI(0xcc3)] =
      "minecraft:standing_banner"),
    (kM[lI(0x38d)] =
      "minecraft:standing_sign"),
    (kM[lI(0xaae)] = lI(0x8bd)),
    (kM[lI(0x848)] = lI(0x1819)),
    (kM["Stone"] = lI(0x1520)),
    (kM[lI(0x944)] =
      "minecraft:stone_brick_double_slab"),
    (kM[lI(0x1655)] =
      "minecraft:stone_brick_slab"),
    (kM[lI(0x134b)] = lI(0x1222)),
    (kM["StoneBrickWall"] =
      lI(0x1711)),
    (kM[lI(0x168f)] = lI(0x15e4)),
    (kM[lI(0xbf3)] = lI(0x5bd)),
    (kM[lI(0xc7d)] = lI(0x10ff)),
    (kM[lI(0xc0b)] = lI(0x15c6)),
    (kM[lI(0x1579)] = lI(0x5f9)),
    (kM[lI(0xdd8)] = lI(0x6fe)),
    (kM[lI(0xd7e)] = lI(0x88d)),
    (kM[lI(0x11c0)] = lI(0x71e)),
    (kM[lI(0x48b)] =
      "minecraft:stripped_birch_log"),
    (kM[lI(0x18ba)] =
      "minecraft:stripped_birch_wood"),
    (kM[lI(0xbc3)] = lI(0x1901)),
    (kM[
      "StrippedCherryWood"
    ] = lI(0x2fb)),
    (kM[lI(0x780)] = lI(0x436)),
    (kM[lI(0xce8)] = lI(0x477)),
    (kM[lI(0x14ff)] = lI(0xbd4)),
    (kM[
      "StrippedDarkOakWood"
    ] = lI(0x23a)),
    (kM[
      "StrippedJungleLog"
    ] =
      "minecraft:stripped_jungle_log"),
    (kM[
      "StrippedJungleWood"
    ] = lI(0xf3c)),
    (kM[lI(0x30a)] = lI(0x8d0)),
    (kM[lI(0x1035)] = lI(0xd98)),
    (kM[lI(0x1187)] = lI(0xe93)),
    (kM["StrippedOakWood"] =
      "minecraft:stripped_oak_wood"),
    (kM[lI(0xe6b)] =
      "minecraft:stripped_pale_oak_log"),
    (kM[lI(0x406)] = lI(0x392)),
    (kM[lI(0xe68)] = lI(0x31c)),
    (kM[lI(0x7fa)] = lI(0x1287)),
    (kM[
      "StrippedWarpedHyphae"
    ] = lI(0xc7f)),
    (kM[lI(0x65e)] =
      "minecraft:stripped_warped_stem"),
    (kM["StructureBlock"] =
      lI(0x434)),
    (kM[lI(0xbd1)] =
      "minecraft:structure_void"),
    (kM[lI(0xc27)] = lI(0x14cc)),
    (kM[lI(0x2b1)] = lI(0x5b8)),
    (kM[lI(0x12f4)] = lI(0x5e0)),
    (kM[lI(0xcef)] = lI(0x759)),
    (kM[lI(0xf56)] =
      "minecraft:tall_dry_grass"),
    (kM[lI(0xb89)] = lI(0x18e6)),
    (kM[lI(0x16e9)] =
      "minecraft:target"),
    (kM["TintedGlass"] = lI(0x17f1)),
    (kM[lI(0x74b)] = "minecraft:tnt"),
    (kM["Torch"] =
      "minecraft:torch"),
    (kM[lI(0x17c)] = lI(0x218)),
    (kM[lI(0x1168)] = lI(0xb49)),
    (kM[lI(0x69a)] = lI(0xa3a)),
    (kM[lI(0xf8c)] = lI(0xfb1)),
    (kM["TrialSpawner"] = lI(0x107d)),
    (kM["TripWire"] = lI(0x694)),
    (kM[lI(0x7ad)] =
      "minecraft:tripwire_hook"),
    (kM[lI(0x1766)] = lI(0x7aa)),
    (kM[lI(0x917)] =
      "minecraft:tube_coral_block"),
    (kM[lI(0x61c)] =
      "minecraft:tube_coral_fan"),
    (kM[lI(0xf43)] = lI(0x1448)),
    (kM[lI(0x1201)] = lI(0x904)),
    (kM[lI(0xeab)] = lI(0x12d0)),
    (kM["TuffBrickSlab"] = lI(0x16e6)),
    (kM["TuffBrickStairs"] =
      lI(0x14b1)),
    (kM[lI(0x1310)] =
      "minecraft:tuff_brick_wall"),
    (kM[lI(0x1e0)] = lI(0xba0)),
    (kM["TuffDoubleSlab"] =
      lI(0x664)),
    (kM[lI(0x1dc)] =
      "minecraft:tuff_slab"),
    (kM["TuffStairs"] = lI(0x925)),
    (kM[lI(0xd11)] = lI(0x441)),
    (kM[lI(0xc17)] = lI(0x8fe)),
    (kM["TwistingVines"] = lI(0x92a)),
    (kM[lI(0x7c2)] = lI(0xa76)),
    (kM[lI(0x14df)] =
      "minecraft:underwater_torch"),
    (kM["UndyedShulkerBox"] =
      lI(0x615)),
    (kM["Unknown"] = lI(0x87f)),
    (kM[lI(0x1804)] = lI(0x1210)),
    (kM[
      "UnpoweredComparator"
    ] = lI(0x14c3)),
    (kM[lI(0x952)] =
      "minecraft:unpowered_repeater"),
    (kM["Vault"] = lI(0x1740)),
    (kM[lI(0xe7e)] = lI(0xc50)),
    (kM["Vine"] =
      "minecraft:vine"),
    (kM["WallBanner"] =
      "minecraft:wall_banner"),
    (kM[lI(0x21e)] = lI(0xb68)),
    (kM[lI(0x261)] =
      "minecraft:warped_button"),
    (kM[lI(0x168d)] = lI(0x155a)),
    (kM[lI(0xfbc)] = lI(0x177a)),
    (kM["WarpedFence"] = lI(0x1c4)),
    (kM[lI(0x165e)] = lI(0x18f6)),
    (kM[lI(0x1134)] = lI(0x58b)),
    (kM[lI(0x14eb)] = lI(0x13f3)),
    (kM[lI(0x15b1)] = lI(0x778)),
    (kM[lI(0xf2f)] = lI(0xc24)),
    (kM["WarpedPlanks"] = lI(0x1912)),
    (kM[lI(0xa29)] = lI(0x3f2)),
    (kM[lI(0x930)] = lI(0x920)),
    (kM[lI(0x43a)] =
      "minecraft:warped_shelf"),
    (kM[lI(0x17e0)] = lI(0x181c)),
    (kM["WarpedStairs"] = lI(0xb75)),
    (kM[lI(0x53c)] = lI(0x324)),
    (kM[lI(0xad1)] = lI(0x1a5)),
    (kM[lI(0xf9d)] = lI(0x68a)),
    (kM[lI(0x1001)] = lI(0x923)),
    (kM["WarpedWartBlock"] =
      "minecraft:warped_wart_block"),
    (kM[lI(0x115d)] = lI(0x14b8)),
    (kM[lI(0x8c9)] = lI(0x6bf)),
    (kM[
      "WaxedChiseledCopper"
    ] = lI(0x7cb)),
    (kM[lI(0xa57)] =
      "minecraft:waxed_copper"),
    (kM[lI(0x364)] =
      "minecraft:waxed_copper_bars"),
    (kM["WaxedCopperBulb"] =
      lI(0xcd4)),
    (kM["WaxedCopperChain"] =
      "minecraft:waxed_copper_chain"),
    (kM["WaxedCopperChest"] =
      lI(0x16e0)),
    (kM[lI(0x124b)] = lI(0x9f9)),
    (kM[
      "WaxedCopperGolemStatue"
    ] = lI(0x1a0)),
    (kM[lI(0x152f)] = lI(0x13d2)),
    (kM[lI(0x169c)] = lI(0x15e3)),
    (kM[lI(0x14aa)] =
      "minecraft:waxed_copper_trapdoor"),
    (kM[lI(0xbdf)] = lI(0x758)),
    (kM[lI(0x1225)] = lI(0x123b)),
    (kM[lI(0x5ff)] = lI(0xbdd)),
    (kM[lI(0x1865)] = lI(0x1033)),
    (kM[lI(0x4c1)] = lI(0x189e)),
    (kM[lI(0x180a)] =
      "minecraft:waxed_exposed_copper"),
    (kM[lI(0xfe1)] = lI(0x3aa)),
    (kM[
      "WaxedExposedCopperBulb"
    ] = lI(0xf69)),
    (kM[
      "WaxedExposedCopperChain"
    ] =
      "minecraft:waxed_exposed_copper_chain"),
    (kM[lI(0x547)] = lI(0xf63)),
    (kM[lI(0xfde)] = lI(0x1fc)),
    (kM[lI(0x8bb)] = lI(0x1751)),
    (kM[lI(0x156f)] = lI(0x118d)),
    (kM[lI(0xb53)] = lI(0x4a6)),
    (kM[lI(0x11a2)] = lI(0x15d6)),
    (kM[lI(0xa11)] = lI(0x674)),
    (kM[
      "WaxedExposedCutCopperSlab"
    ] = lI(0x342)),
    (kM[lI(0x1572)] = lI(0x18d9)),
    (kM[lI(0xa83)] =
      "minecraft:waxed_exposed_double_cut_copper_slab"),
    (kM[lI(0x322)] = lI(0xdaa)),
    (kM[
      "WaxedLightningRod"
    ] = lI(0x1378)),
    (kM[lI(0x115c)] = lI(0xe2a)),
    (kM[lI(0x1a3)] = lI(0x455)),
    (kM[lI(0x5d0)] = lI(0x1768)),
    (kM[
      "WaxedOxidizedCopperBulb"
    ] = lI(0x257)),
    (kM[lI(0xf4d)] = lI(0x25b)),
    (kM[lI(0x189b)] = lI(0x4a0)),
    (kM[lI(0x1859)] = lI(0x113d)),
    (kM[lI(0x169e)] = lI(0x1ed)),
    (kM[lI(0x1418)] =
      "minecraft:waxed_oxidized_copper_grate"),
    (kM[lI(0x115a)] = lI(0x291)),
    (kM[lI(0xab6)] = lI(0x12d3)),
    (kM[lI(0x4ba)] =
      "minecraft:waxed_oxidized_cut_copper"),
    (kM[lI(0x1242)] = lI(0x897)),
    (kM[lI(0x2fe)] = lI(0x1442)),
    (kM[lI(0x14c1)] = lI(0x1934)),
    (kM[lI(0xb55)] =
      "minecraft:waxed_oxidized_lightning_rod"),
    (kM[lI(0x1b8)] =
      "minecraft:waxed_weathered_chiseled_copper"),
    (kM[
      "WaxedWeatheredCopper"
    ] = lI(0x13b4)),
    (kM[lI(0x1141)] = lI(0xb13)),
    (kM[lI(0x43d)] = lI(0x869)),
    (kM[lI(0x1730)] =
      "minecraft:waxed_weathered_copper_chain"),
    (kM[
      "WaxedWeatheredCopperChest"
    ] = lI(0x90f)),
    (kM[
      "WaxedWeatheredCopperDoor"
    ] = lI(0x11fa)),
    (kM[
      "WaxedWeatheredCopperGolemStatue"
    ] = lI(0xf29)),
    (kM[lI(0x1639)] = lI(0x44d)),
    (kM[lI(0xbcc)] =
      "minecraft:waxed_weathered_copper_lantern"),
    (kM[
      "WaxedWeatheredCopperTrapdoor"
    ] = lI(0xd27)),
    (kM[lI(0xef1)] = lI(0x3ca)),
    (kM[
      "WaxedWeatheredCutCopperSlab"
    ] = lI(0x1909)),
    (kM[lI(0x15b0)] = lI(0x407)),
    (kM[lI(0x931)] =
      "minecraft:waxed_weathered_double_cut_copper_slab"),
    (kM[
      "WaxedWeatheredLightningRod"
    ] = lI(0x390)),
    (kM[
      "WeatheredChiseledCopper"
    ] = lI(0x8b6)),
    (kM[lI(0x2e3)] = lI(0xd41)),
    (kM[lI(0xd36)] = lI(0xd82)),
    (kM[lI(0xce4)] = lI(0x1763)),
    (kM[lI(0xb43)] = lI(0x4a3)),
    (kM[lI(0x432)] = lI(0x21c)),
    (kM[
      "WeatheredCopperDoor"
    ] =
      "minecraft:weathered_copper_door"),
    (kM[lI(0x1470)] = lI(0x5d5)),
    (kM[lI(0x83d)] = lI(0x894)),
    (kM[lI(0x1928)] = lI(0x7c7)),
    (kM[lI(0x14c8)] = lI(0x580)),
    (kM[lI(0x9b6)] = lI(0x9dc)),
    (kM[lI(0x5ce)] = lI(0xefe)),
    (kM[lI(0x116e)] = lI(0xa0f)),
    (kM[lI(0xaf6)] = lI(0x12b0)),
    (kM[
      "WeatheredLightningRod"
    ] = lI(0x64c)),
    (kM["Web"] =
      "minecraft:web"),
    (kM[lI(0x82c)] = lI(0x87b)),
    (kM[lI(0xa8d)] =
      "minecraft:wet_sponge"),
    (kM["Wheat"] =
      "minecraft:wheat"),
    (kM[lI(0x34c)] = lI(0x12db)),
    (kM[lI(0x7ae)] =
      "minecraft:white_candle_cake"),
    (kM[lI(0xa7e)] = lI(0x136a)),
    (kM[lI(0x697)] = lI(0x12f0)),
    (kM[
      "WhiteConcretePowder"
    ] =
      "minecraft:white_concrete_powder"),
    (kM[lI(0x5a9)] = lI(0x17c8)),
    (kM["WhiteShulkerBox"] =
      lI(0x1532)),
    (kM[lI(0x183a)] = lI(0xfc2)),
    (kM[lI(0x3f7)] = lI(0xfe7)),
    (kM[lI(0x12c5)] = lI(0x18db)),
    (kM[lI(0xc39)] = lI(0x1600)),
    (kM[lI(0x10d9)] = lI(0x79b)),
    (kM["Wildflowers"] = lI(0x153a)),
    (kM[lI(0x936)] =
      "minecraft:wither_rose"),
    (kM[lI(0xf91)] = lI(0x524)),
    (kM[lI(0xc92)] =
      "minecraft:wooden_button"),
    (kM[lI(0x98c)] = lI(0x83e)),
    (kM[lI(0x1291)] = lI(0x489)),
    (kM[lI(0x1102)] = lI(0x12fa)),
    (kM[lI(0x1525)] = lI(0x1586)),
    (kM["YellowCarpet"] = lI(0xb11)),
    (kM["YellowConcrete"] =
      "minecraft:yellow_concrete"),
    (kM[lI(0xc15)] = lI(0xf1f)),
    (kM[
      "YellowGlazedTerracotta"
    ] = lI(0x150c)),
    (kM["YellowShulkerBox"] =
      lI(0xf54)),
    (kM[lI(0xb06)] =
      "minecraft:yellow_stained_glass"),
    (kM[
      "YellowStainedGlassPane"
    ] = lI(0x1502)),
    (kM[lI(0x1714)] =
      "minecraft:yellow_terracotta"),
    (kM[lI(0x84f)] = lI(0x86d)),
    (kM[lI(0x4ef)] = lI(0x386)),
    kM
  ))(bS || {}),
  bT = ((kM) => (
    (kM[lI(0xbcb)] =
      "minecraft:control_scheme_camera"),
    (kM[lI(0x13bd)] = lI(0x1326)),
    (kM[lI(0x278)] = lI(0x16f8)),
    (kM[lI(0x18ad)] =
      "minecraft:follow_orbit"),
    (kM[lI(0x2af)] = lI(0x1ac)),
    (kM["ThirdPerson"] = lI(0x2f7)),
    (kM[lI(0x66e)] =
      "minecraft:third_person_front"),
    kM
  ))(bT || {}),
  bU = ((kM) => (
    (kM[lI(0x362)] = lI(0xf06)),
    (kM["EnderPearl"] = lI(0x12b2)),
    (kM["GoatHorn"] = lI(0xc8a)),
    (kM[lI(0x1884)] = lI(0x82b)),
    (kM["Spear"] = lI(0x954)),
    (kM["WindCharge"] = lI(0x1317)),
    kM
  ))(bU || {}),
  bV = ((kM) => (
    (kM[lI(0x6bc)] = lI(0x12f9)),
    (kM["Overworld"] = lI(0x453)),
    (kM[lI(0xed3)] = lI(0x12d8)),
    kM
  ))(bV || {}),
  bW = ((kM) => (
    (kM[lI(0x1eb)] = lI(0xaf3)),
    (kM[lI(0x521)] = lI(0x552)),
    (kM[lI(0x18d0)] = lI(0x1237)),
    (kM[lI(0x5a7)] = lI(0x1071)),
    (kM["ConduitPower"] = lI(0x18b9)),
    (kM["Darkness"] = lI(0x1361)),
    (kM[lI(0xbfb)] = lI(0x10fd)),
    (kM[lI(0x5d3)] =
      "minecraft:fire_resistance"),
    (kM[lI(0x12a8)] = lI(0xa89)),
    (kM[lI(0x1410)] = lI(0x95b)),
    (kM[lI(0x10a6)] = lI(0x221)),
    (kM["Infested"] =
      "minecraft:infested"),
    (kM["InstantDamage"] = lI(0x16d8)),
    (kM["InstantHealth"] =
      "minecraft:instant_health"),
    (kM[lI(0x132c)] =
      "minecraft:invisibility"),
    (kM[lI(0x1dd)] = lI(0x1022)),
    (kM[lI(0x7a5)] = lI(0x411)),
    (kM[lI(0x1589)] = lI(0xc0e)),
    (kM[lI(0x303)] = lI(0xf65)),
    (kM["NightVision"] =
      "minecraft:night_vision"),
    (kM[lI(0x9f4)] =
      "minecraft:oozing"),
    (kM[lI(0xf83)] = lI(0xb79)),
    (kM[lI(0xbf8)] = lI(0xc9e)),
    (kM[lI(0xe0e)] = lI(0xe90)),
    (kM["Resistance"] = lI(0x16d3)),
    (kM[lI(0x8a3)] = lI(0x15aa)),
    (kM[lI(0xd02)] =
      "minecraft:slow_falling"),
    (kM[lI(0x1567)] = lI(0x12a7)),
    (kM[lI(0x1e1)] = lI(0xb12)),
    (kM[lI(0xb21)] = lI(0x71a)),
    (kM[lI(0xb28)] = lI(0x1186)),
    (kM[lI(0x133d)] = lI(0xd79)),
    (kM[lI(0x9b4)] = lI(0x8ab)),
    (kM[lI(0x1926)] = lI(0x183c)),
    (kM["Weaving"] = lI(0x54f)),
    (kM[lI(0x959)] = lI(0xa39)),
    (kM["Wither"] =
      "minecraft:wither"),
    kM
  ))(bW || {}),
  bX = ((kM) => (
    (kM["AquaAffinity"] = lI(0x86a)),
    (kM[lI(0x163f)] = lI(0x177e)),
    (kM[lI(0x1680)] = lI(0xd86)),
    (kM[lI(0x839)] = lI(0x3f9)),
    (kM[lI(0x1355)] = lI(0x10e8)),
    (kM["Breach"] = lI(0xb22)),
    (kM[lI(0x911)] =
      "minecraft:channeling"),
    (kM["Density"] =
      "minecraft:density"),
    (kM[lI(0xf45)] = lI(0x1040)),
    (kM["Efficiency"] = lI(0x98a)),
    (kM["FeatherFalling"] =
      lI(0xbb7)),
    (kM[lI(0xe76)] = lI(0x1cb)),
    (kM[lI(0x10b8)] = lI(0x99f)),
    (kM[lI(0xbaf)] = lI(0x421)),
    (kM["Fortune"] = lI(0x5fc)),
    (kM[lI(0xe03)] = lI(0x1486)),
    (kM[lI(0x27f)] = lI(0x177f)),
    (kM[lI(0x8b3)] = lI(0x1591)),
    (kM[lI(0x6f4)] = lI(0x104a)),
    (kM[lI(0xebf)] = lI(0xa7a)),
    (kM[lI(0x13e5)] =
      "minecraft:luck_of_the_sea"),
    (kM[lI(0x345)] =
      "minecraft:lunge"),
    (kM[lI(0x15bc)] = lI(0xcfc)),
    (kM[lI(0x919)] = lI(0x989)),
    (kM[lI(0xb41)] = lI(0x12c4)),
    (kM[lI(0x2d0)] = lI(0x1666)),
    (kM["Power"] = lI(0x17ae)),
    (kM[lI(0xb7a)] =
      "minecraft:projectile_protection"),
    (kM[lI(0x62b)] = lI(0x110c)),
    (kM[lI(0x173f)] = lI(0xf16)),
    (kM[lI(0x104e)] = lI(0x823)),
    (kM[lI(0x135c)] = lI(0x13db)),
    (kM[lI(0x94f)] = lI(0x49b)),
    (kM[lI(0x8ba)] = lI(0x12dd)),
    (kM[lI(0x855)] =
      "minecraft:silk_touch"),
    (kM["Smite"] = lI(0x164e)),
    (kM[lI(0x1133)] = lI(0x1752)),
    (kM[lI(0xe8a)] =
      "minecraft:swift_sneak"),
    (kM[lI(0x1078)] = lI(0x1116)),
    (kM[lI(0xed4)] = lI(0x764)),
    (kM[lI(0xb3e)] =
      "minecraft:vanishing"),
    (kM[lI(0x772)] = lI(0xac7)),
    kM
  ))(bX || {}),
  bY = ((kM) => (
    (kM[lI(0xd7f)] = lI(0x185d)),
    (kM[lI(0xde1)] = lI(0x41c)),
    (kM["AreaEffectCloud"] =
      lI(0x4c0)),
    (kM[lI(0xb5d)] =
      "minecraft:armadillo"),
    (kM[lI(0x355)] = lI(0x1253)),
    (kM["Arrow"] =
      "minecraft:arrow"),
    (kM[lI(0x15e8)] = lI(0x1026)),
    (kM[lI(0x490)] = "minecraft:bat"),
    (kM[lI(0x211)] = lI(0x1895)),
    (kM[lI(0x663)] =
      "minecraft:blaze"),
    (kM[lI(0x1023)] = lI(0x1858)),
    (kM[lI(0x825)] = lI(0xa3b)),
    (kM[lI(0x16e7)] = lI(0xb99)),
    (kM[
      "BreezeWindChargeProjectile"
    ] = lI(0x1661)),
    (kM[lI(0xe1a)] =
      "minecraft:camel"),
    (kM[lI(0xebd)] = lI(0x16c9)),
    (kM[lI(0x18fa)] = "minecraft:cat"),
    (kM[lI(0x5b3)] =
      "minecraft:cave_spider"),
    (kM["ChestBoat"] = lI(0xdee)),
    (kM[lI(0xeeb)] =
      "minecraft:chest_minecart"),
    (kM[lI(0x6f9)] = lI(0x57d)),
    (kM[lI(0x59f)] = lI(0xeb8)),
    (kM[lI(0x1298)] =
      "minecraft:command_block_minecart"),
    (kM["CopperGolem"] =
      "minecraft:copper_golem"),
    (kM[lI(0x1100)] = "minecraft:cow"),
    (kM[lI(0x457)] = lI(0xf5d)),
    (kM[lI(0xe7f)] = lI(0x11c3)),
    (kM[lI(0x15b3)] = lI(0x1806)),
    (kM[lI(0x1872)] =
      "minecraft:donkey"),
    (kM[lI(0x2c8)] =
      "minecraft:dragon_fireball"),
    (kM[lI(0x14d2)] =
      "minecraft:drowned"),
    (kM[lI(0xf98)] = lI(0x18dd)),
    (kM[lI(0xfbd)] = lI(0x75b)),
    (kM[lI(0xc09)] = lI(0xff3)),
    (kM[lI(0x171a)] = lI(0x71c)),
    (kM[lI(0x12ac)] =
      "minecraft:ender_pearl"),
    (kM[lI(0xc5a)] = lI(0x18e1)),
    (kM[lI(0x89f)] = lI(0x1677)),
    (kM[lI(0x1343)] = lI(0xb9b)),
    (kM["EyeOfEnderSignal"] =
      "minecraft:eye_of_ender_signal"),
    (kM["Fireball"] = lI(0x880)),
    (kM["FireworksRocket"] =
      lI(0x10dd)),
    (kM[lI(0x7c5)] = lI(0xf6b)),
    (kM[lI(0xc9f)] = "minecraft:fox"),
    (kM[lI(0x1924)] = lI(0xe81)),
    (kM[lI(0xbde)] = lI(0x1150)),
    (kM[lI(0xcad)] = lI(0x567)),
    (kM["Goat"] = lI(0xd0e)),
    (kM["Guardian"] = lI(0x1275)),
    (kM[lI(0x6f0)] = lI(0x269)),
    (kM[lI(0x133f)] = lI(0xf57)),
    (kM[lI(0xd81)] =
      "minecraft:hopper_minecart"),
    (kM[lI(0x71b)] = lI(0x1467)),
    (kM[lI(0x4a1)] = lI(0xef0)),
    (kM[lI(0x8b1)] = lI(0x647)),
    (kM[lI(0x17d)] = lI(0x1937)),
    (kM[lI(0x323)] = lI(0x8b2)),
    (kM["Llama"] = lI(0xb50)),
    (kM[lI(0x90c)] =
      "minecraft:llama_spit"),
    (kM[lI(0xcbf)] =
      "minecraft:magma_cube"),
    (kM["Minecart"] = lI(0x12ec)),
    (kM[lI(0x191a)] =
      "minecraft:mooshroom"),
    (kM[lI(0x17cd)] = lI(0x1682)),
    (kM[lI(0x246)] = lI(0x17f8)),
    (kM["Npc"] = lI(0xec9)),
    (kM[lI(0x1216)] = lI(0x1465)),
    (kM[
      "OminousItemSpawner"
    ] = lI(0x658)),
    (kM[lI(0x1003)] =
      "minecraft:panda"),
    (kM["Parched"] =
      "minecraft:parched"),
    (kM[lI(0xaac)] = lI(0x9bd)),
    (kM[lI(0x44c)] = lI(0x994)),
    (kM[lI(0x1890)] = "minecraft:pig"),
    (kM[lI(0x82d)] = lI(0x654)),
    (kM["PiglinBrute"] =
      "minecraft:piglin_brute"),
    (kM["Pillager"] =
      "minecraft:pillager"),
    (kM[lI(0x13b7)] = lI(0xd5d)),
    (kM[lI(0x61d)] =
      "minecraft:polar_bear"),
    (kM["Pufferfish"] =
      "minecraft:pufferfish"),
    (kM[lI(0xa32)] = lI(0x2d1)),
    (kM["Ravager"] = lI(0x1931)),
    (kM[lI(0x70a)] = lI(0x140d)),
    (kM[lI(0x787)] = lI(0x259)),
    (kM[lI(0x6b8)] = lI(0xfc1)),
    (kM[lI(0x1352)] = lI(0x525)),
    (kM[lI(0x8a6)] =
      "minecraft:silverfish"),
    (kM[lI(0x68f)] =
      "minecraft:skeleton"),
    (kM[lI(0x89a)] =
      "minecraft:skeleton_horse"),
    (kM[lI(0xe09)] = lI(0x1256)),
    (kM["SmallFireball"] = lI(0x33f)),
    (kM[lI(0xc01)] =
      "minecraft:sniffer"),
    (kM[lI(0xbb3)] = lI(0x47b)),
    (kM["Snowball"] =
      "minecraft:snowball"),
    (kM["Spider"] = lI(0xb82)),
    (kM[lI(0xf10)] = lI(0xbce)),
    (kM[lI(0x2fa)] =
      "minecraft:squid"),
    (kM[lI(0x805)] =
      "minecraft:stray"),
    (kM[lI(0x1426)] = lI(0x956)),
    (kM[lI(0x1e2)] = lI(0xbb8)),
    (kM[lI(0xacb)] = lI(0x1393)),
    (kM[lI(0x74b)] = lI(0x53f)),
    (kM[lI(0x883)] =
      "minecraft:tnt_minecart"),
    (kM[lI(0x11df)] =
      "minecraft:trader_llama"),
    (kM[lI(0x738)] =
      "minecraft:tripod_camera"),
    (kM[lI(0xe8c)] = lI(0x2a0)),
    (kM[lI(0x1624)] = lI(0x1487)),
    (kM[lI(0x18d2)] = lI(0x136f)),
    (kM[lI(0x3c0)] =
      "minecraft:villager"),
    (kM["VillagerV2"] =
      "minecraft:villager_v2"),
    (kM[lI(0x18d3)] = lI(0x14d8)),
    (kM[lI(0x11be)] = lI(0x1036)),
    (kM[lI(0x136e)] = lI(0x4db)),
    (kM[
      "WindChargeProjectile"
    ] = lI(0x1c0)),
    (kM[lI(0x1809)] = lI(0x9c6)),
    (kM[lI(0x1108)] =
      "minecraft:wither"),
    (kM["WitherSkeleton"] =
      "minecraft:wither_skeleton"),
    (kM[lI(0x892)] = lI(0x81c)),
    (kM[lI(0x116d)] = lI(0x563)),
    (kM[lI(0x358)] =
      "minecraft:wolf"),
    (kM[lI(0x126f)] =
      "minecraft:xp_bottle"),
    (kM[lI(0x1743)] =
      "minecraft:xp_orb"),
    (kM[lI(0x15a5)] = lI(0xeb0)),
    (kM[lI(0x18f3)] = lI(0x8f8)),
    (kM[lI(0xb5a)] = lI(0xdc5)),
    (kM[lI(0xe8f)] = lI(0x84a)),
    (kM[lI(0xd62)] = lI(0xf3d)),
    (kM[lI(0xe20)] = lI(0x255)),
    (kM[lI(0x173d)] = lI(0xf2e)),
    kM
  ))(bY || {}),
  bZ = ((kM) => (
    (kM[lI(0x134a)] = lI(0xa5d)),
    (kM[lI(0x31a)] = lI(0x3e3)),
    (kM["BuriedTreasure"] =
      lI(0x1135)),
    (kM[lI(0x1056)] = lI(0xffb)),
    (kM[lI(0x154b)] = lI(0x10b6)),
    (kM["Mansion"] = lI(0x4f1)),
    (kM["Mineshaft"] = lI(0x6d9)),
    (kM[lI(0xe75)] = lI(0x1905)),
    (kM[lI(0x1ff)] = lI(0x669)),
    (kM[lI(0x1606)] = lI(0x64f)),
    (kM[lI(0xb2d)] = lI(0x135a)),
    (kM["Shipwreck"] = lI(0x1545)),
    (kM["Stronghold"] = lI(0x162e)),
    (kM[lI(0x433)] = lI(0x143a)),
    (kM[lI(0xd23)] =
      "minecraft:trail_ruins"),
    (kM[lI(0x1387)] = lI(0x3b5)),
    (kM[lI(0x1377)] = lI(0xc52)),
    kM
  ))(bZ || {}),
  c0 = ((kM) => (
    (kM[lI(0x8be)] = lI(0xe31)),
    (kM[lI(0x3a1)] = lI(0x35e)),
    (kM[lI(0x448)] = lI(0x13af)),
    (kM["AcaciaDoor"] =
      "minecraft:acacia_door"),
    (kM[lI(0x3f6)] = lI(0xa88)),
    (kM[lI(0x8c3)] = lI(0x3a3)),
    (kM[
      "AcaciaHangingSign"
    ] = lI(0xf34)),
    (kM["AcaciaLeaves"] = lI(0x5f6)),
    (kM["AcaciaLog"] = lI(0x134e)),
    (kM[lI(0xb1b)] =
      "minecraft:acacia_planks"),
    (kM[lI(0x1ba)] = lI(0x233)),
    (kM[lI(0x3d8)] = lI(0x800)),
    (kM[lI(0xaa9)] =
      "minecraft:acacia_shelf"),
    (kM[lI(0xb6f)] = lI(0x2de)),
    (kM["AcaciaSlab"] = lI(0x23f)),
    (kM[lI(0x15dc)] = lI(0xb42)),
    (kM["AcaciaTrapdoor"] =
      lI(0x11d4)),
    (kM[lI(0x1280)] = lI(0x107c)),
    (kM["ActivatorRail"] =
      "minecraft:activator_rail"),
    (kM[lI(0xed5)] = lI(0x1384)),
    (kM[lI(0x33d)] = lI(0x1466)),
    (kM[lI(0x18bf)] =
      "minecraft:allow"),
    (kM[lI(0x13ce)] =
      "minecraft:amethyst_block"),
    (kM["AmethystCluster"] =
      lI(0xc91)),
    (kM[lI(0xc49)] = lI(0x17c7)),
    (kM[lI(0xfd3)] = lI(0x16c2)),
    (kM[lI(0xfa9)] = lI(0x1313)),
    (kM[lI(0x227)] =
      "minecraft:andesite_slab"),
    (kM[lI(0xd06)] = lI(0x147e)),
    (kM[lI(0xf5c)] = lI(0x1075)),
    (kM[lI(0x1875)] = lI(0xf9f)),
    (kM[lI(0x143d)] = lI(0x334)),
    (kM[lI(0x1844)] = lI(0xc1f)),
    (kM[lI(0xb94)] = lI(0x7ff)),
    (kM[lI(0x11de)] = lI(0x8c0)),
    (kM[lI(0x17d2)] = lI(0xb0e)),
    (kM[lI(0x355)] =
      "minecraft:armor_stand"),
    (kM[lI(0xefa)] = lI(0x4cc)),
    (kM[lI(0x73e)] = lI(0x80d)),
    (kM[lI(0x247)] = lI(0x750)),
    (kM[lI(0x1587)] =
      "minecraft:axolotl_spawn_egg"),
    (kM[lI(0x127d)] = lI(0xabf)),
    (kM[lI(0x9e9)] = lI(0x84e)),
    (kM[
      "AzaleaLeavesFlowered"
    ] = lI(0x1784)),
    (kM[lI(0xf05)] = lI(0x18bb)),
    (kM[lI(0x165b)] = lI(0xe88)),
    (kM[lI(0xf35)] = lI(0xcf2)),
    (kM[lI(0xe26)] = lI(0x6ee)),
    (kM[lI(0x1356)] = lI(0xa98)),
    (kM[lI(0x977)] = lI(0x1749)),
    (kM[lI(0x12a5)] = lI(0x19e)),
    (kM["BambooFence"] =
      "minecraft:bamboo_fence"),
    (kM["BambooFenceGate"] =
      lI(0x18ce)),
    (kM[lI(0xd7c)] =
      "minecraft:bamboo_hanging_sign"),
    (kM["BambooMosaic"] =
      "minecraft:bamboo_mosaic"),
    (kM["BambooMosaicSlab"] =
      lI(0x13cc)),
    (kM[lI(0x1877)] =
      "minecraft:bamboo_mosaic_stairs"),
    (kM[lI(0x222)] =
      "minecraft:bamboo_planks"),
    (kM[
      "BambooPressurePlate"
    ] = lI(0x3e0)),
    (kM[lI(0x368)] = lI(0x1615)),
    (kM[lI(0x9cf)] = lI(0x895)),
    (kM[lI(0xccd)] = lI(0x157e)),
    (kM[lI(0xbe9)] = lI(0xcb3)),
    (kM[lI(0x1286)] = lI(0xcb6)),
    (kM[lI(0x903)] = lI(0x679)),
    (kM[lI(0x1a8)] = lI(0x1309)),
    (kM[lI(0xa1f)] = lI(0x1728)),
    (kM[lI(0x640)] = lI(0x2df)),
    (kM["Basalt"] = lI(0x5d6)),
    (kM["BatSpawnEgg"] = lI(0x9b0)),
    (kM["Beacon"] = lI(0x3db)),
    (kM["Bed"] =
      "minecraft:bed"),
    (kM[lI(0x554)] =
      "minecraft:bedrock"),
    (kM["BeeNest"] = lI(0xea7)),
    (kM[lI(0x1156)] = lI(0x170a)),
    (kM["Beef"] = lI(0x1527)),
    (kM["Beehive"] =
      "minecraft:beehive"),
    (kM["Beetroot"] = lI(0x14b5)),
    (kM[lI(0x150e)] = lI(0x1333)),
    (kM[lI(0x482)] = lI(0x24c)),
    (kM[lI(0x946)] = lI(0x79d)),
    (kM[lI(0xe1e)] =
      "minecraft:big_dripleaf"),
    (kM["BirchBoat"] = lI(0xbb1)),
    (kM[lI(0x55a)] = lI(0xbc6)),
    (kM[lI(0x18cb)] = lI(0x1073)),
    (kM["BirchDoor"] =
      "minecraft:birch_door"),
    (kM["BirchFence"] = lI(0x1834)),
    (kM[lI(0xdf2)] = lI(0x649)),
    (kM[lI(0x1647)] = lI(0x212)),
    (kM[lI(0x14d5)] = lI(0x8d2)),
    (kM[lI(0x4d4)] = lI(0x1797)),
    (kM["BirchPlanks"] = lI(0x156d)),
    (kM[lI(0x1185)] =
      "minecraft:birch_pressure_plate"),
    (kM[lI(0xcbb)] = lI(0x1a4)),
    (kM[lI(0xe5c)] = lI(0x164)),
    (kM[lI(0x747)] = lI(0x940)),
    (kM[lI(0x1829)] = lI(0x3ba)),
    (kM[lI(0x381)] = lI(0xe69)),
    (kM["BirchTrapdoor"] =
      "minecraft:birch_trapdoor"),
    (kM["BirchWood"] = lI(0x5f4)),
    (kM["BlackBundle"] = lI(0x509)),
    (kM["BlackCandle"] =
      "minecraft:black_candle"),
    (kM["BlackCarpet"] = lI(0xed1)),
    (kM[lI(0x51a)] = lI(0x1430)),
    (kM[
      "BlackConcretePowder"
    ] = lI(0x13b3)),
    (kM[lI(0x1843)] =
      "minecraft:black_dye"),
    (kM[lI(0x1463)] = lI(0x39e)),
    (kM[lI(0x3bb)] =
      "minecraft:black_harness"),
    (kM[lI(0x91b)] = lI(0x3e6)),
    (kM[lI(0x8fa)] = lI(0x13ee)),
    (kM[lI(0x1505)] = lI(0xc05)),
    (kM[lI(0x16f9)] = lI(0x206)),
    (kM[lI(0x1099)] =
      "minecraft:black_wool"),
    (kM[lI(0x1128)] =
      "minecraft:blackstone"),
    (kM[lI(0xdf9)] = lI(0x15d4)),
    (kM[lI(0xc7a)] = lI(0x1827)),
    (kM[lI(0x505)] = lI(0xd78)),
    (kM[lI(0xed8)] =
      "minecraft:blade_pottery_sherd"),
    (kM[lI(0x1df)] = lI(0x1104)),
    (kM[lI(0x4ed)] = lI(0x1792)),
    (kM[lI(0xee4)] = lI(0x929)),
    (kM[lI(0x374)] =
      "minecraft:blaze_spawn_egg"),
    (kM[lI(0x1930)] = lI(0x18de)),
    (kM[lI(0x132b)] = lI(0xf07)),
    (kM[lI(0xb5f)] = lI(0x1861)),
    (kM[lI(0xd6d)] = lI(0xf1d)),
    (kM[
      "BlueConcretePowder"
    ] = lI(0x11a1)),
    (kM[lI(0x9d4)] = lI(0x40a)),
    (kM[lI(0x1420)] =
      "minecraft:blue_egg"),
    (kM[lI(0x1855)] = lI(0x217)),
    (kM["BlueHarness"] = lI(0x447)),
    (kM[lI(0x811)] = lI(0x45b)),
    (kM[lI(0x7d5)] =
      "minecraft:blue_orchid"),
    (kM["BlueShulkerBox"] =
      "minecraft:blue_shulker_box"),
    (kM["BlueStainedGlass"] =
      "minecraft:blue_stained_glass"),
    (kM[lI(0xdf5)] = lI(0x9bf)),
    (kM[lI(0x10c4)] = lI(0xa51)),
    (kM[lI(0x590)] = lI(0x17db)),
    (kM[lI(0xece)] =
      "minecraft:bogged_spawn_egg"),
    (kM[lI(0x1697)] = lI(0x1724)),
    (kM["Bone"] = lI(0x749)),
    (kM[lI(0x10de)] = lI(0x1799)),
    (kM["BoneMeal"] = lI(0x382)),
    (kM[lI(0x186)] =
      "minecraft:book"),
    (kM["Bookshelf"] = lI(0x1346)),
    (kM["BorderBlock"] = lI(0x5c8)),
    (kM[lI(0x7a6)] =
      "minecraft:bordure_indented_banner_pattern"),
    (kM[lI(0x135f)] = lI(0x991)),
    (kM[lI(0x166a)] = lI(0x1153)),
    (kM[lI(0x8c7)] =
      "minecraft:brain_coral"),
    (kM[lI(0xc31)] = lI(0xd92)),
    (kM["BrainCoralFan"] = lI(0x172d)),
    (kM[lI(0xf79)] =
      "minecraft:bread"),
    (kM[lI(0xa14)] = lI(0xf96)),
    (kM["BreezeSpawnEgg"] =
      lI(0x601)),
    (kM[lI(0x56d)] = lI(0xb73)),
    (kM[lI(0x185c)] = lI(0x20c)),
    (kM[lI(0x1bf)] = lI(0x2f8)),
    (kM["BrickBlock"] = lI(0x1623)),
    (kM["BrickSlab"] = lI(0xd28)),
    (kM[lI(0x1646)] = lI(0xbf5)),
    (kM[lI(0xce2)] =
      "minecraft:brick_wall"),
    (kM[lI(0x76b)] = lI(0xec7)),
    (kM[lI(0x42b)] = lI(0x9ed)),
    (kM["BrownCarpet"] = lI(0x628)),
    (kM[lI(0x7e6)] = lI(0x688)),
    (kM[
      "BrownConcretePowder"
    ] = lI(0x1267)),
    (kM["BrownDye"] =
      "minecraft:brown_dye"),
    (kM[lI(0x39d)] = lI(0xb64)),
    (kM[lI(0x161c)] = lI(0x389)),
    (kM["BrownHarness"] = lI(0x1618)),
    (kM["BrownMushroom"] = lI(0xc04)),
    (kM[lI(0xab4)] = lI(0x974)),
    (kM["BrownShulkerBox"] =
      lI(0x23d)),
    (kM[
      "BrownStainedGlass"
    ] = lI(0x65f)),
    (kM[lI(0x17a5)] = lI(0x150d)),
    (kM["BrownTerracotta"] =
      "minecraft:brown_terracotta"),
    (kM[lI(0x380)] = lI(0xcaf)),
    (kM[lI(0xac6)] = lI(0xcdd)),
    (kM[lI(0x11fd)] =
      "minecraft:bubble_coral"),
    (kM["BubbleCoralBlock"] =
      lI(0x1903)),
    (kM[lI(0x12d6)] = lI(0x1f1)),
    (kM[lI(0x11d3)] = lI(0x1454)),
    (kM[lI(0x105c)] = lI(0x13d3)),
    (kM[lI(0x8e3)] = lI(0x349)),
    (kM[lI(0x9b3)] = lI(0x722)),
    (kM[lI(0x168e)] =
      "minecraft:bush"),
    (kM[lI(0xe17)] = lI(0x172)),
    (kM["CactusFlower"] = lI(0x847)),
    (kM[lI(0x665)] = lI(0xe9e)),
    (kM[lI(0xecf)] = lI(0x15f6)),
    (kM[lI(0x1213)] = lI(0x7d8)),
    (kM[
      "CamelHuskSpawnEgg"
    ] = lI(0x1770)),
    (kM[lI(0x958)] =
      "minecraft:camel_spawn_egg"),
    (kM[lI(0x17ee)] = lI(0x993)),
    (kM[lI(0x1148)] = lI(0x1727)),
    (kM["Carrot"] = lI(0xaf9)),
    (kM[lI(0x9e5)] = lI(0x17a9)),
    (kM[lI(0xafd)] = lI(0xb17)),
    (kM[lI(0xfb3)] = lI(0x1166)),
    (kM[lI(0xe58)] =
      "minecraft:cat_spawn_egg"),
    (kM[lI(0x41d)] =
      "minecraft:cauldron"),
    (kM[lI(0xe59)] =
      "minecraft:cave_spider_spawn_egg"),
    (kM[
      "ChainCommandBlock"
    ] = lI(0x630)),
    (kM["ChainmailBoots"] =
      lI(0x5dd)),
    (kM[lI(0x109f)] = lI(0x13e6)),
    (kM[lI(0x12bd)] = lI(0x174d)),
    (kM[lI(0x13d1)] = lI(0xaa0)),
    (kM[lI(0x335)] = lI(0x522)),
    (kM["CherryBoat"] = lI(0x2f5)),
    (kM["CherryButton"] = lI(0xdf7)),
    (kM[lI(0x1477)] = lI(0x228)),
    (kM[lI(0x7b8)] =
      "minecraft:cherry_door"),
    (kM[lI(0x12aa)] = lI(0x329)),
    (kM[lI(0xe32)] = lI(0xb30)),
    (kM[lI(0x3ec)] = lI(0x1793)),
    (kM[lI(0x1485)] = lI(0xb08)),
    (kM["CherryLog"] = lI(0xc65)),
    (kM["CherryPlanks"] = lI(0xbe4)),
    (kM[lI(0x17c5)] = lI(0xd13)),
    (kM[lI(0x150a)] = lI(0x191f)),
    (kM[lI(0x18c5)] = lI(0x1644)),
    (kM["CherrySign"] = lI(0xa21)),
    (kM[lI(0x755)] = lI(0xfe6)),
    (kM[lI(0x7b1)] = lI(0xa7c)),
    (kM[lI(0x14e6)] = lI(0x15ce)),
    (kM[lI(0xd09)] =
      "minecraft:cherry_wood"),
    (kM[lI(0x50c)] = lI(0x16f1)),
    (kM["ChestMinecart"] = lI(0x1394)),
    (kM[lI(0x6f9)] =
      "minecraft:chicken"),
    (kM[lI(0x1453)] =
      "minecraft:chicken_spawn_egg"),
    (kM[lI(0xf2c)] =
      "minecraft:chipped_anvil"),
    (kM[lI(0x90b)] = lI(0x1632)),
    (kM[lI(0x179)] = lI(0xd4f)),
    (kM[lI(0x1285)] = lI(0x1826)),
    (kM[lI(0x17c0)] =
      "minecraft:chiseled_nether_bricks"),
    (kM[lI(0x898)] = lI(0x1563)),
    (kM[lI(0x1896)] = lI(0x17e6)),
    (kM[lI(0x1457)] =
      "minecraft:chiseled_red_sandstone"),
    (kM[lI(0x340)] = lI(0x110f)),
    (kM[lI(0x10b9)] = lI(0x18b3)),
    (kM[
      "ChiseledStoneBricks"
    ] = lI(0x1a9)),
    (kM[lI(0x3e9)] = lI(0xb01)),
    (kM[lI(0x859)] = lI(0xe6c)),
    (kM["ChorusFlower"] =
      "minecraft:chorus_flower"),
    (kM["ChorusFruit"] = lI(0x11fb)),
    (kM[lI(0xbc5)] =
      "minecraft:chorus_plant"),
    (kM["Clay"] = lI(0x159b)),
    (kM["ClayBall"] = lI(0x1795)),
    (kM[lI(0x1643)] =
      "minecraft:clock"),
    (kM[lI(0x123a)] =
      "minecraft:closed_eyeblossom"),
    (kM[lI(0xe3e)] = lI(0x867)),
    (kM[lI(0x319)] =
      "minecraft:coal_block"),
    (kM[lI(0x6a7)] =
      "minecraft:coal_ore"),
    (kM["CoarseDirt"] = lI(0xfd8)),
    (kM[lI(0x3cb)] =
      "minecraft:coast_armor_trim_smithing_template"),
    (kM["CobbledDeepslate"] =
      lI(0x14da)),
    (kM[lI(0xf75)] = lI(0xdb0)),
    (kM[lI(0x113a)] =
      "minecraft:cobbled_deepslate_stairs"),
    (kM[lI(0x141f)] = lI(0x149c)),
    (kM["Cobblestone"] =
      "minecraft:cobblestone"),
    (kM["CobblestoneSlab"] =
      lI(0xfa4)),
    (kM["CobblestoneWall"] =
      lI(0xeaf)),
    (kM[lI(0x12a0)] = lI(0xe3d)),
    (kM[lI(0x59f)] = lI(0xeb8)),
    (kM[lI(0x653)] =
      "minecraft:cod_bucket"),
    (kM[lI(0x132f)] =
      "minecraft:cod_spawn_egg"),
    (kM[lI(0x9d9)] =
      "minecraft:command_block"),
    (kM[lI(0x1298)] = lI(0x15d9)),
    (kM[lI(0x1439)] =
      "minecraft:comparator"),
    (kM[lI(0xef5)] = lI(0x1599)),
    (kM[lI(0x4f9)] = lI(0x1516)),
    (kM[lI(0x22b)] =
      "minecraft:conduit"),
    (kM[lI(0x370)] = lI(0xa30)),
    (kM[lI(0x15c7)] = lI(0x133a)),
    (kM[lI(0x174a)] = lI(0x61e)),
    (kM[lI(0xb90)] = lI(0x65d)),
    (kM[lI(0xbb4)] = lI(0x1723)),
    (kM[lI(0xe89)] =
      "minecraft:cooked_rabbit"),
    (kM[lI(0x127b)] =
      "minecraft:cooked_salmon"),
    (kM[lI(0x11a7)] = lI(0xa3f)),
    (kM["CopperAxe"] = lI(0x1c8)),
    (kM[lI(0x1391)] = lI(0x65c)),
    (kM["CopperBlock"] = lI(0x1344)),
    (kM["CopperBoots"] = lI(0x12c3)),
    (kM[lI(0xc68)] = lI(0xacf)),
    (kM[lI(0x6c8)] = lI(0x7c1)),
    (kM[lI(0x254)] = lI(0x369)),
    (kM[lI(0xca6)] =
      "minecraft:copper_chestplate"),
    (kM["CopperDoor"] = lI(0x7ce)),
    (kM[lI(0x147b)] = lI(0x452)),
    (kM[lI(0x1648)] = lI(0x175a)),
    (kM[lI(0xbfd)] = lI(0x975)),
    (kM["CopperHelmet"] = lI(0x11af)),
    (kM[lI(0x34f)] = lI(0x4d3)),
    (kM["CopperHorseArmor"] =
      "minecraft:copper_horse_armor"),
    (kM[lI(0x167)] =
      "minecraft:copper_ingot"),
    (kM[lI(0xea1)] = lI(0x49a)),
    (kM[lI(0x1105)] = lI(0x88e)),
    (kM[lI(0x542)] = lI(0xeba)),
    (kM[lI(0xa49)] = lI(0xa2a)),
    (kM[lI(0x85c)] = lI(0x51b)),
    (kM["CopperPickaxe"] = lI(0xe63)),
    (kM[lI(0x170)] = lI(0x297)),
    (kM[lI(0x1629)] = lI(0x611)),
    (kM[lI(0x3ea)] =
      "minecraft:copper_sword"),
    (kM[lI(0x138b)] = lI(0xd42)),
    (kM[lI(0x798)] = lI(0xa15)),
    (kM["Cornflower"] = lI(0x12e2)),
    (kM[lI(0x14e0)] =
      "minecraft:cow_spawn_egg"),
    (kM[lI(0xe5e)] =
      "minecraft:cracked_deepslate_bricks"),
    (kM[lI(0xaf2)] = lI(0x2ff)),
    (kM[lI(0x14d9)] =
      "minecraft:cracked_nether_bricks"),
    (kM[
      "CrackedPolishedBlackstoneBricks"
    ] = lI(0xd93)),
    (kM[lI(0x13b8)] =
      "minecraft:cracked_stone_bricks"),
    (kM[lI(0x15c8)] = lI(0x1349)),
    (kM["CraftingTable"] = lI(0x83b)),
    (kM["CreakingHeart"] = lI(0x1868)),
    (kM[lI(0xeca)] = lI(0x179d)),
    (kM[lI(0x1549)] = lI(0x1144)),
    (kM[lI(0x133b)] = lI(0x11eb)),
    (kM[lI(0xcab)] = lI(0x942)),
    (kM["CrimsonButton"] = lI(0x98d)),
    (kM[lI(0xf0b)] =
      "minecraft:crimson_door"),
    (kM["CrimsonFence"] =
      "minecraft:crimson_fence"),
    (kM["CrimsonFenceGate"] =
      "minecraft:crimson_fence_gate"),
    (kM[lI(0x751)] =
      "minecraft:crimson_fungus"),
    (kM[lI(0x1838)] = lI(0x1081)),
    (kM[lI(0x1690)] = lI(0x1ad)),
    (kM[lI(0xf19)] =
      "minecraft:crimson_nylium"),
    (kM[lI(0xb56)] = lI(0x6dc)),
    (kM[
      "CrimsonPressurePlate"
    ] = lI(0xeb9)),
    (kM[lI(0x549)] =
      "minecraft:crimson_roots"),
    (kM[lI(0x385)] = lI(0xa78)),
    (kM["CrimsonSign"] = lI(0x6c2)),
    (kM["CrimsonSlab"] = lI(0x1392)),
    (kM[lI(0x1179)] =
      "minecraft:crimson_stairs"),
    (kM[lI(0x2ad)] = lI(0x1bc)),
    (kM[lI(0x16cb)] = lI(0x18ec)),
    (kM[lI(0x122f)] = lI(0x7c0)),
    (kM[lI(0x16b6)] = lI(0x1372)),
    (kM["CutCopper"] = lI(0x1518)),
    (kM[lI(0xfa6)] = lI(0xb20)),
    (kM["CutCopperStairs"] =
      lI(0x10b0)),
    (kM[lI(0x1202)] =
      "minecraft:cut_red_sandstone"),
    (kM[
      "CutRedSandstoneSlab"
    ] = lI(0xfdc)),
    (kM["CutSandstone"] = lI(0x9ee)),
    (kM[lI(0xf97)] =
      "minecraft:cut_sandstone_slab"),
    (kM[lI(0x1409)] = lI(0x494)),
    (kM["CyanCandle"] = lI(0x1028)),
    (kM[lI(0xbc7)] = lI(0x678)),
    (kM[lI(0xddf)] = lI(0xa9f)),
    (kM[lI(0x15ea)] = lI(0x12cb)),
    (kM[lI(0x1248)] = lI(0x3b3)),
    (kM[
      "CyanGlazedTerracotta"
    ] = lI(0xe4e)),
    (kM["CyanHarness"] =
      "minecraft:cyan_harness"),
    (kM[lI(0x13f9)] = lI(0x5d2)),
    (kM[lI(0xa92)] = lI(0x117a)),
    (kM[
      "CyanStainedGlassPane"
    ] = lI(0x105b)),
    (kM[lI(0x1103)] = lI(0xe5d)),
    (kM[lI(0x7c8)] = lI(0x146e)),
    (kM[lI(0xcbd)] = lI(0x1390)),
    (kM[lI(0x17d8)] =
      "minecraft:dandelion"),
    (kM[lI(0xa40)] = lI(0x191)),
    (kM[lI(0x52a)] = lI(0xbfa)),
    (kM[lI(0xd21)] = lI(0x6dd)),
    (kM["DarkOakChestBoat"] =
      lI(0x1238)),
    (kM[lI(0x73a)] = lI(0xa10)),
    (kM[lI(0x1878)] =
      "minecraft:dark_oak_fence"),
    (kM[lI(0x11d6)] = lI(0x58c)),
    (kM[lI(0x114e)] = lI(0x2a5)),
    (kM["DarkOakLeaves"] = lI(0x1f6)),
    (kM["DarkOakLog"] = lI(0x10fa)),
    (kM[lI(0x304)] = lI(0xa7b)),
    (kM[
      "DarkOakPressurePlate"
    ] =
      "minecraft:dark_oak_pressure_plate"),
    (kM["DarkOakSapling"] =
      lI(0x96e)),
    (kM[lI(0x427)] =
      "minecraft:dark_oak_shelf"),
    (kM["DarkOakSign"] = lI(0x1499)),
    (kM["DarkOakSlab"] = lI(0x1b6)),
    (kM[lI(0xb6a)] = lI(0x3bd)),
    (kM[lI(0xe65)] = lI(0x10b5)),
    (kM[lI(0xf46)] = lI(0xebc)),
    (kM[lI(0xe67)] = lI(0xe1d)),
    (kM[lI(0x752)] = lI(0x11ea)),
    (kM[lI(0xa68)] = lI(0xeb7)),
    (kM[lI(0x534)] =
      "minecraft:daylight_detector"),
    (kM["DeadBrainCoral"] =
      "minecraft:dead_brain_coral"),
    (kM[lI(0x243)] = lI(0x9f8)),
    (kM[lI(0x122b)] = lI(0x6c3)),
    (kM[lI(0xf4c)] = lI(0x48a)),
    (kM[lI(0x167b)] = lI(0xb07)),
    (kM[
      "DeadBubbleCoralFan"
    ] =
      "minecraft:dead_bubble_coral_fan"),
    (kM[lI(0x10ba)] =
      "minecraft:dead_fire_coral"),
    (kM[lI(0x1510)] = lI(0x512)),
    (kM[lI(0x95d)] = lI(0x167e)),
    (kM[lI(0x410)] =
      "minecraft:dead_horn_coral"),
    (kM[lI(0x1296)] = lI(0xc0c)),
    (kM[lI(0x625)] =
      "minecraft:dead_horn_coral_fan"),
    (kM[lI(0x15fb)] =
      "minecraft:dead_tube_coral"),
    (kM[
      "DeadTubeCoralBlock"
    ] =
      "minecraft:dead_tube_coral_block"),
    (kM["DeadTubeCoralFan"] =
      "minecraft:dead_tube_coral_fan"),
    (kM["Deadbush"] = lI(0x1570)),
    (kM["DecoratedPot"] = lI(0x1478)),
    (kM["Deepslate"] =
      "minecraft:deepslate"),
    (kM[lI(0x853)] = lI(0x4ad)),
    (kM[lI(0x1064)] = lI(0x1114)),
    (kM[lI(0xa95)] =
      "minecraft:deepslate_brick_wall"),
    (kM["DeepslateBricks"] =
      lI(0x4d0)),
    (kM["DeepslateCoalOre"] =
      lI(0x154a)),
    (kM[lI(0x4ec)] = lI(0xd5c)),
    (kM[
      "DeepslateDiamondOre"
    ] = lI(0x28e)),
    (kM[
      "DeepslateEmeraldOre"
    ] =
      "minecraft:deepslate_emerald_ore"),
    (kM[lI(0x1074)] = lI(0x147c)),
    (kM[lI(0x1ee)] = lI(0x607)),
    (kM[
      "DeepslateLapisOre"
    ] = lI(0x13b2)),
    (kM[
      "DeepslateRedstoneOre"
    ] = lI(0x8b4)),
    (kM[
      "DeepslateTileSlab"
    ] =
      "minecraft:deepslate_tile_slab"),
    (kM[lI(0x1592)] = lI(0xab7)),
    (kM[
      "DeepslateTileWall"
    ] = lI(0x13c0)),
    (kM["DeepslateTiles"] =
      "minecraft:deepslate_tiles"),
    (kM[lI(0x1154)] = lI(0xd5a)),
    (kM[lI(0x7a0)] =
      "minecraft:detector_rail"),
    (kM[lI(0x16b0)] = lI(0x122e)),
    (kM[lI(0x1788)] =
      "minecraft:diamond_axe"),
    (kM[lI(0x14f7)] = lI(0x14ac)),
    (kM[lI(0x1613)] = lI(0x947)),
    (kM[lI(0x10b1)] = lI(0x8cf)),
    (kM["DiamondHelmet"] = lI(0x236)),
    (kM["DiamondHoe"] = lI(0x7f8)),
    (kM[lI(0x13a2)] = lI(0xcd5)),
    (kM[lI(0x2d3)] = lI(0x1a6)),
    (kM[
      "DiamondNautilusArmor"
    ] = lI(0xe7b)),
    (kM[lI(0x1312)] = lI(0xa96)),
    (kM["DiamondPickaxe"] =
      lI(0x1363)),
    (kM[lI(0x520)] = lI(0xb63)),
    (kM[lI(0x1330)] =
      "minecraft:diamond_spear"),
    (kM["DiamondSword"] =
      "minecraft:diamond_sword"),
    (kM[lI(0xf15)] = lI(0x5ab)),
    (kM[lI(0x6bd)] =
      "minecraft:diorite_slab"),
    (kM[lI(0x50f)] = lI(0x1847)),
    (kM[lI(0x156b)] =
      "minecraft:diorite_wall"),
    (kM[lI(0x112b)] = lI(0xec2)),
    (kM[lI(0xe7c)] = lI(0x11a9)),
    (kM[lI(0x12da)] = lI(0x85f)),
    (kM["Dispenser"] = lI(0x1127)),
    (kM["DolphinSpawnEgg"] =
      lI(0xb44)),
    (kM[lI(0x169d)] =
      "minecraft:donkey_spawn_egg"),
    (kM["DragonBreath"] =
      "minecraft:dragon_breath"),
    (kM[lI(0x225)] = lI(0xa82)),
    (kM["DragonHead"] = lI(0x9fb)),
    (kM[lI(0x15d2)] = lI(0xa58)),
    (kM[lI(0x37c)] = lI(0x13f7)),
    (kM[lI(0xb3f)] = lI(0x1008)),
    (kM[lI(0x129a)] =
      "minecraft:dripstone_block"),
    (kM["Dropper"] = lI(0x78f)),
    (kM["DrownedSpawnEgg"] =
      "minecraft:drowned_spawn_egg"),
    (kM[lI(0x1369)] = lI(0x30b)),
    (kM[lI(0xbcd)] =
      "minecraft:echo_shard"),
    (kM[lI(0xf98)] = lI(0x18dd)),
    (kM[lI(0x2ce)] = lI(0x134d)),
    (kM[lI(0xf38)] = lI(0x199)),
    (kM[lI(0xc57)] =
      "minecraft:emerald"),
    (kM["EmeraldBlock"] = lI(0x997)),
    (kM[lI(0x11b1)] = lI(0x131f)),
    (kM["EmptyMap"] =
      "minecraft:empty_map"),
    (kM[lI(0xe37)] =
      "minecraft:enchanted_book"),
    (kM[lI(0xf9a)] = lI(0xa61)),
    (kM[lI(0xaec)] = lI(0x1272)),
    (kM[lI(0x5eb)] = lI(0x4fc)),
    (kM["EndBricks"] = lI(0xeaa)),
    (kM["EndCrystal"] =
      "minecraft:end_crystal"),
    (kM["EndPortalFrame"] =
      lI(0x9a6)),
    (kM[lI(0x914)] = lI(0x7ca)),
    (kM[lI(0xf2d)] = lI(0x119a)),
    (kM[lI(0x178b)] = lI(0x83c)),
    (kM[
      "EndStoneBrickWall"
    ] = lI(0xc46)),
    (kM[lI(0x8a7)] =
      "minecraft:ender_chest"),
    (kM[lI(0x497)] =
      "minecraft:ender_dragon_spawn_egg"),
    (kM[lI(0x11a8)] =
      "minecraft:ender_eye"),
    (kM[lI(0x12ac)] = lI(0x12b2)),
    (kM[lI(0x1652)] = lI(0x10d0)),
    (kM[lI(0xed7)] = lI(0x23c)),
    (kM[lI(0x1226)] = lI(0x103e)),
    (kM[lI(0xf59)] = lI(0x908)),
    (kM[lI(0x18c7)] = lI(0x1800)),
    (kM[lI(0xe45)] = lI(0x1206)),
    (kM[lI(0xa34)] =
      "minecraft:exposed_copper"),
    (kM[lI(0xb6b)] =
      "minecraft:exposed_copper_bars"),
    (kM[lI(0x95f)] =
      "minecraft:exposed_copper_bulb"),
    (kM[
      "ExposedCopperChain"
    ] = lI(0x28c)),
    (kM[
      "ExposedCopperChest"
    ] =
      "minecraft:exposed_copper_chest"),
    (kM[
      "ExposedCopperDoor"
    ] = lI(0xde5)),
    (kM[
      "ExposedCopperGolemStatue"
    ] = lI(0xbac)),
    (kM[lI(0x60d)] = lI(0x81e)),
    (kM[lI(0xfc4)] =
      "minecraft:exposed_copper_lantern"),
    (kM[
      "ExposedCopperTrapdoor"
    ] = lI(0xb6d)),
    (kM[lI(0xec1)] = lI(0x8a9)),
    (kM[
      "ExposedCutCopperSlab"
    ] = lI(0x1902)),
    (kM[lI(0xfa2)] = lI(0xa69)),
    (kM[lI(0x2a1)] = lI(0x1603)),
    (kM[lI(0xd65)] =
      "minecraft:eye_armor_trim_smithing_template"),
    (kM["Farmland"] = lI(0x14b4)),
    (kM[lI(0x12fd)] =
      "minecraft:feather"),
    (kM["FenceGate"] = lI(0x284)),
    (kM[lI(0xb91)] = lI(0x46b)),
    (kM[lI(0xf25)] = lI(0xf52)),
    (kM[lI(0x1522)] = lI(0x7fe)),
    (kM[lI(0xa66)] = lI(0x148d)),
    (kM["FireCharge"] = lI(0x13c1)),
    (kM[lI(0x1881)] =
      "minecraft:fire_coral"),
    (kM[lI(0x139d)] =
      "minecraft:fire_coral_block"),
    (kM[lI(0x305)] = lI(0xd37)),
    (kM[lI(0x15ed)] = lI(0xe1f)),
    (kM[lI(0xbbb)] = lI(0x237)),
    (kM[lI(0xce7)] =
      "minecraft:firework_star"),
    (kM[lI(0x179c)] =
      "minecraft:fishing_rod"),
    (kM[lI(0x1329)] = lI(0xf30)),
    (kM[lI(0x1534)] = lI(0x151d)),
    (kM[lI(0xdfe)] = lI(0x6a9)),
    (kM[lI(0x555)] = lI(0x576)),
    (kM[lI(0xc4f)] = lI(0xa6e)),
    (kM[lI(0xb87)] = lI(0x36e)),
    (kM[
      "FlowerBannerPattern"
    ] =
      "minecraft:flower_banner_pattern"),
    (kM[lI(0x4d1)] =
      "minecraft:flower_pot"),
    (kM["FloweringAzalea"] =
      "minecraft:flowering_azalea"),
    (kM["FoxSpawnEgg"] = lI(0x896)),
    (kM[lI(0xf7a)] = lI(0x1436)),
    (kM[lI(0x18c6)] = lI(0x12af)),
    (kM[lI(0x68b)] = lI(0x11c2)),
    (kM[lI(0xa72)] = lI(0x12ba)),
    (kM[lI(0xe99)] = lI(0xfca)),
    (kM[lI(0x17a)] = lI(0x10d5)),
    (kM[lI(0x985)] = lI(0x17d4)),
    (kM[lI(0x106f)] = lI(0x13c6)),
    (kM[lI(0xf11)] = lI(0xa67)),
    (kM[lI(0x8a0)] = lI(0x153d)),
    (kM[lI(0x1032)] = lI(0x1737)),
    (kM[lI(0x78b)] =
      "minecraft:glass_pane"),
    (kM[lI(0x8bc)] =
      "minecraft:glistering_melon_slice"),
    (kM[lI(0x12b6)] =
      "minecraft:globe_banner_pattern"),
    (kM[lI(0x1758)] = lI(0x16a7)),
    (kM[lI(0x976)] = lI(0x346)),
    (kM[lI(0x144b)] = lI(0xeb1)),
    (kM[lI(0x939)] =
      "minecraft:glow_lichen"),
    (kM[
      "GlowSquidSpawnEgg"
    ] = lI(0x18d)),
    (kM[lI(0xae9)] = lI(0x9c2)),
    (kM[lI(0x18c1)] = lI(0x158c)),
    (kM["GoatHorn"] =
      "minecraft:goat_horn"),
    (kM[lI(0xdcd)] =
      "minecraft:goat_spawn_egg"),
    (kM[lI(0x5f0)] = lI(0x818)),
    (kM[lI(0x29e)] = lI(0x6e5)),
    (kM[lI(0x4c5)] =
      "minecraft:gold_nugget"),
    (kM[lI(0xdc6)] = lI(0x1816)),
    (kM[lI(0xa5f)] = lI(0xca3)),
    (kM[lI(0x90a)] = lI(0x85e)),
    (kM[lI(0x1558)] = lI(0x1251)),
    (kM[lI(0x1437)] = lI(0xc81)),
    (kM[lI(0x49f)] = lI(0x106d)),
    (kM[lI(0x123d)] = lI(0x1031)),
    (kM[lI(0x788)] = lI(0x8bf)),
    (kM["GoldenHoe"] = lI(0x170c)),
    (kM[lI(0xc75)] = lI(0x1406)),
    (kM[lI(0x78e)] = lI(0x11bd)),
    (kM[lI(0x2c1)] = lI(0x39a)),
    (kM[lI(0xfc7)] =
      "minecraft:golden_pickaxe"),
    (kM[lI(0x556)] = lI(0xb1a)),
    (kM[lI(0x180c)] = lI(0x1713)),
    (kM["GoldenSpear"] = lI(0x94b)),
    (kM[lI(0x4cb)] =
      "minecraft:golden_sword"),
    (kM[lI(0x955)] = lI(0x318)),
    (kM[lI(0x1016)] = lI(0x252)),
    (kM[lI(0x2e7)] =
      "minecraft:granite_stairs"),
    (kM[lI(0x72c)] = lI(0x13aa)),
    (kM[lI(0x14f5)] =
      "minecraft:grass_block"),
    (kM[lI(0xc8f)] = lI(0x2a3)),
    (kM[lI(0x1933)] =
      "minecraft:gravel"),
    (kM[lI(0x7e4)] = lI(0x1501)),
    (kM[lI(0xccc)] = lI(0xfdb)),
    (kM["GrayCarpet"] = lI(0x1413)),
    (kM[lI(0xd14)] =
      "minecraft:gray_concrete"),
    (kM[lI(0x232)] = lI(0x178f)),
    (kM[lI(0xaf1)] = lI(0x6f2)),
    (kM[
      "GrayGlazedTerracotta"
    ] = lI(0x163d)),
    (kM[lI(0xd95)] = lI(0x943)),
    (kM["GrayShulkerBox"] =
      lI(0xe66)),
    (kM[lI(0x12f5)] =
      "minecraft:gray_stained_glass"),
    (kM[lI(0x16e5)] =
      "minecraft:gray_stained_glass_pane"),
    (kM[lI(0x1584)] = lI(0x1397)),
    (kM[lI(0x620)] = lI(0x1283)),
    (kM[lI(0xba6)] = lI(0xfbb)),
    (kM["GreenCandle"] = lI(0x11fc)),
    (kM[lI(0xd05)] = lI(0x18f2)),
    (kM["GreenConcrete"] = lI(0x517)),
    (kM[
      "GreenConcretePowder"
    ] = lI(0x12c7)),
    (kM[lI(0xe42)] =
      "minecraft:green_dye"),
    (kM[lI(0x16b2)] =
      "minecraft:green_glazed_terracotta"),
    (kM["GreenHarness"] = lI(0x17f5)),
    (kM[lI(0x1798)] = lI(0x8ff)),
    (kM[
      "GreenStainedGlass"
    ] = lI(0x1138)),
    (kM[lI(0xddc)] = lI(0x1815)),
    (kM[lI(0x192f)] = lI(0x533)),
    (kM[lI(0xe64)] =
      "minecraft:green_wool"),
    (kM[lI(0x11ae)] = lI(0x63d)),
    (kM[lI(0x13a0)] = lI(0x1732)),
    (kM[lI(0x1422)] = lI(0xe34)),
    (kM[lI(0xebb)] = lI(0xba9)),
    (kM[lI(0x135b)] = lI(0x1302)),
    (kM[lI(0x1ec)] = lI(0x1d7)),
    (kM[lI(0xb3b)] = lI(0x15c4)),
    (kM["HardenedClay"] =
      "minecraft:hardened_clay"),
    (kM[lI(0xe70)] =
      "minecraft:hay_block"),
    (kM["HeartOfTheSea"] = lI(0x16a1)),
    (kM[
      "HeartPotterySherd"
    ] = lI(0x1447)),
    (kM[lI(0xe36)] =
      "minecraft:heartbreak_pottery_sherd"),
    (kM["HeavyCore"] = lI(0x153e)),
    (kM[lI(0xe8e)] = lI(0xeb2)),
    (kM["HoglinSpawnEgg"] =
      lI(0xda6)),
    (kM[lI(0x731)] = lI(0x106e)),
    (kM[lI(0x1658)] = lI(0xc2f)),
    (kM["Honeycomb"] = lI(0x12b3)),
    (kM[lI(0x1371)] = lI(0xa74)),
    (kM["Hopper"] = lI(0x14dc)),
    (kM["HopperMinecart"] =
      lI(0x17c3)),
    (kM[lI(0xe4a)] = lI(0x158b)),
    (kM["HornCoralBlock"] =
      "minecraft:horn_coral_block"),
    (kM[lI(0x1438)] = lI(0xde6)),
    (kM[lI(0x17ac)] = lI(0x1058)),
    (kM[
      "HostArmorTrimSmithingTemplate"
    ] = lI(0x1825)),
    (kM[lI(0x602)] =
      "minecraft:howl_pottery_sherd"),
    (kM[lI(0x12b7)] = lI(0x960)),
    (kM[lI(0x1665)] = lI(0x123f)),
    (kM[lI(0x93c)] =
      "minecraft:infested_chiseled_stone_bricks"),
    (kM[lI(0x47f)] = lI(0x492)),
    (kM[lI(0xa43)] =
      "minecraft:infested_cracked_stone_bricks"),
    (kM[lI(0x127f)] = lI(0x72f)),
    (kM[
      "InfestedMossyStoneBricks"
    ] = lI(0xbff)),
    (kM[lI(0x1149)] =
      "minecraft:infested_stone"),
    (kM[lI(0x171d)] = lI(0x971)),
    (kM["InkSac"] = lI(0x1194)),
    (kM[lI(0xb76)] = lI(0x1305)),
    (kM[lI(0x18e3)] = lI(0x603)),
    (kM[lI(0x1373)] =
      "minecraft:iron_block"),
    (kM[lI(0xb4f)] = lI(0x5dc)),
    (kM[lI(0x3c2)] = lI(0x12bf)),
    (kM[lI(0xe79)] =
      "minecraft:iron_chestplate"),
    (kM["IronDoor"] = lI(0x138f)),
    (kM[lI(0x1524)] =
      "minecraft:iron_golem_spawn_egg"),
    (kM[lI(0x2e0)] = lI(0xa0e)),
    (kM[lI(0xdfa)] = lI(0xa53)),
    (kM[lI(0x11b5)] = lI(0x428)),
    (kM[lI(0x493)] =
      "minecraft:iron_ingot"),
    (kM[lI(0xca9)] =
      "minecraft:iron_leggings"),
    (kM[lI(0x1771)] = lI(0x14f3)),
    (kM[lI(0xe1c)] =
      "minecraft:iron_nugget"),
    (kM[lI(0x1568)] = lI(0x1250)),
    (kM[lI(0x696)] = lI(0xaff)),
    (kM["IronShovel"] = lI(0xc30)),
    (kM["IronSpear"] =
      "minecraft:iron_spear"),
    (kM[lI(0x483)] = lI(0x16c7)),
    (kM[lI(0xb32)] = lI(0xe24)),
    (kM[lI(0x49c)] = lI(0xd2e)),
    (kM[lI(0x166b)] = lI(0x1a1)),
    (kM["JungleBoat"] = lI(0x17ea)),
    (kM[lI(0x11f6)] = lI(0x1548)),
    (kM[lI(0x80e)] = lI(0x250)),
    (kM[lI(0x15ab)] = lI(0x110b)),
    (kM["JungleFence"] = lI(0x15a1)),
    (kM[lI(0xfe2)] = lI(0x137a)),
    (kM[
      "JungleHangingSign"
    ] =
      "minecraft:jungle_hanging_sign"),
    (kM[lI(0xb26)] = lI(0xe9a)),
    (kM[lI(0xcee)] = lI(0xa84)),
    (kM[lI(0x2d4)] =
      "minecraft:jungle_planks"),
    (kM[lI(0x79c)] = lI(0x1669)),
    (kM[lI(0x1873)] = lI(0xda2)),
    (kM[lI(0x1173)] = lI(0x10e5)),
    (kM["JungleSign"] = lI(0x16c8)),
    (kM[lI(0x17af)] =
      "minecraft:jungle_slab"),
    (kM[lI(0x1814)] = lI(0xbe1)),
    (kM[lI(0xbb6)] =
      "minecraft:jungle_trapdoor"),
    (kM["JungleWood"] = lI(0x851)),
    (kM[lI(0x317)] = lI(0x1a2)),
    (kM[lI(0x14f9)] = lI(0x169a)),
    (kM["Lantern"] =
      "minecraft:lantern"),
    (kM[lI(0xa6d)] = lI(0x316)),
    (kM[lI(0x1414)] = lI(0x120e)),
    (kM[lI(0x1731)] = lI(0x248)),
    (kM[lI(0x9a3)] = lI(0x1190)),
    (kM["LargeFern"] = lI(0xfa1)),
    (kM["LavaBucket"] = lI(0x11e0)),
    (kM[lI(0x1208)] =
      "minecraft:lead"),
    (kM[lI(0x75d)] =
      "minecraft:leaf_litter"),
    (kM[lI(0x17ef)] =
      "minecraft:leather"),
    (kM[lI(0x10d3)] =
      "minecraft:leather_boots"),
    (kM[lI(0x15c3)] =
      "minecraft:leather_chestplate"),
    (kM[lI(0x9f1)] = lI(0x543)),
    (kM[lI(0x15db)] = lI(0x1239)),
    (kM[lI(0x5cf)] = lI(0x1650)),
    (kM["Lectern"] = lI(0x2c5)),
    (kM["Lever"] =
      "minecraft:lever"),
    (kM["LightBlock0"] = lI(0x17a0)),
    (kM[lI(0xdf0)] = lI(0x496)),
    (kM[lI(0x3f4)] = lI(0x1f2)),
    (kM[lI(0x31d)] = lI(0x12c6)),
    (kM[lI(0x60e)] = lI(0x12e7)),
    (kM[lI(0x63a)] = lI(0xca5)),
    (kM[lI(0x189d)] = lI(0x13a9)),
    (kM[lI(0x1cc)] = lI(0x188)),
    (kM[lI(0x4ea)] = lI(0xa99)),
    (kM["LightBlock3"] = lI(0xda5)),
    (kM["LightBlock4"] = lI(0x99e)),
    (kM["LightBlock5"] =
      "minecraft:light_block_5"),
    (kM[lI(0x398)] = lI(0x821)),
    (kM["LightBlock7"] = lI(0x81a)),
    (kM[lI(0x18c2)] = lI(0x18ed)),
    (kM[lI(0x36c)] = lI(0x7f7)),
    (kM[lI(0x6de)] = lI(0x1853)),
    (kM[lI(0x2bc)] = lI(0x234)),
    (kM[lI(0xfd6)] = lI(0xdef)),
    (kM[lI(0x12de)] =
      "minecraft:light_blue_concrete"),
    (kM[lI(0x289)] = lI(0x14ad)),
    (kM["LightBlueDye"] = lI(0xf32)),
    (kM[lI(0x1495)] = lI(0x15b8)),
    (kM[lI(0x149a)] = lI(0xdab)),
    (kM[lI(0xf99)] = lI(0x510)),
    (kM[lI(0x1667)] = lI(0x325)),
    (kM[
      "LightBlueStainedGlassPane"
    ] = lI(0x949)),
    (kM[lI(0x570)] = lI(0x13d0)),
    (kM[lI(0xb3d)] = lI(0x711)),
    (kM[lI(0x6ad)] = lI(0xad6)),
    (kM[lI(0x1828)] =
      "minecraft:light_gray_candle"),
    (kM[lI(0xb71)] = lI(0x124f)),
    (kM[
      "LightGrayConcrete"
    ] =
      "minecraft:light_gray_concrete"),
    (kM[lI(0x18d8)] = lI(0x1427)),
    (kM[lI(0x1264)] = lI(0x14ca)),
    (kM[lI(0x13d7)] =
      "minecraft:light_gray_harness"),
    (kM[lI(0xeac)] = lI(0x842)),
    (kM[
      "LightGrayStainedGlass"
    ] = lI(0x148a)),
    (kM[lI(0x14a0)] = lI(0x729)),
    (kM[lI(0xd22)] = lI(0x1357)),
    (kM["LightGrayWool"] = lI(0x179a)),
    (kM[lI(0x1489)] = lI(0x37e)),
    (kM[lI(0xaaf)] = lI(0xa37)),
    (kM[lI(0x1756)] = lI(0xa65)),
    (kM[lI(0xcd1)] = lI(0x7f1)),
    (kM["LimeBundle"] = lI(0x1161)),
    (kM["LimeCandle"] = lI(0x2fc)),
    (kM[lI(0x256)] = lI(0x8c8)),
    (kM[lI(0xc1c)] =
      "minecraft:lime_concrete"),
    (kM[lI(0x16dc)] =
      "minecraft:lime_concrete_powder"),
    (kM["LimeDye"] =
      "minecraft:lime_dye"),
    (kM[lI(0x13be)] = lI(0x13ab)),
    (kM[lI(0x100b)] =
      "minecraft:lime_harness"),
    (kM[lI(0x379)] = lI(0x2c7)),
    (kM[lI(0x514)] =
      "minecraft:lime_stained_glass"),
    (kM[lI(0x338)] = lI(0xb1d)),
    (kM["LimeTerracotta"] =
      lI(0x144c)),
    (kM[lI(0x714)] = lI(0x162a)),
    (kM[lI(0x323)] =
      "minecraft:lingering_potion"),
    (kM["LitPumpkin"] =
      "minecraft:lit_pumpkin"),
    (kM[lI(0x4bd)] = lI(0x75a)),
    (kM["Lodestone"] = lI(0x16d6)),
    (kM[lI(0x149b)] = lI(0x539)),
    (kM[lI(0x78c)] = lI(0x1741)),
    (kM[lI(0xb2f)] = lI(0xf4e)),
    (kM[lI(0x4c8)] =
      "minecraft:magenta_bundle"),
    (kM[lI(0x125c)] =
      "minecraft:magenta_candle"),
    (kM[lI(0xd33)] = lI(0x646)),
    (kM["MagentaConcrete"] =
      lI(0xf67)),
    (kM[
      "MagentaConcretePowder"
    ] =
      "minecraft:magenta_concrete_powder"),
    (kM["MagentaDye"] =
      "minecraft:magenta_dye"),
    (kM[
      "MagentaGlazedTerracotta"
    ] = lI(0xd3b)),
    (kM[lI(0x160e)] = lI(0x1cf)),
    (kM[lI(0x3f1)] =
      "minecraft:magenta_shulker_box"),
    (kM[lI(0x1608)] = lI(0x1085)),
    (kM[lI(0x61b)] = lI(0xa02)),
    (kM[
      "MagentaTerracotta"
    ] = lI(0xd19)),
    (kM[lI(0x62a)] = lI(0x6f6)),
    (kM[lI(0x18cc)] = lI(0xe27)),
    (kM["MagmaCream"] = lI(0x280)),
    (kM[
      "MagmaCubeSpawnEgg"
    ] = lI(0x3e7)),
    (kM[lI(0x402)] =
      "minecraft:mangrove_boat"),
    (kM[lI(0x17a2)] = lI(0x67f)),
    (kM[
      "MangroveChestBoat"
    ] = lI(0x10ce)),
    (kM[lI(0x11cc)] = lI(0x581)),
    (kM["MangroveFence"] = lI(0xb80)),
    (kM[lI(0xd73)] = lI(0x5a6)),
    (kM[lI(0x15f3)] = lI(0xdfc)),
    (kM[lI(0xf5f)] =
      "minecraft:mangrove_leaves"),
    (kM[lI(0x1322)] = lI(0xba4)),
    (kM[lI(0x957)] = lI(0x1899)),
    (kM[lI(0xa38)] =
      "minecraft:mangrove_pressure_plate"),
    (kM[lI(0x14c6)] = lI(0xe61)),
    (kM["MangroveRoots"] =
      "minecraft:mangrove_roots"),
    (kM[lI(0xe56)] = lI(0x744)),
    (kM[lI(0x92b)] = lI(0xaa2)),
    (kM["MangroveSlab"] = lI(0xc6b)),
    (kM[lI(0xb60)] = lI(0x7fc)),
    (kM[lI(0x3c6)] = lI(0x79e)),
    (kM[lI(0x9ec)] = lI(0x137f)),
    (kM[lI(0x192d)] = lI(0x132a)),
    (kM["MelonBlock"] = lI(0x1358)),
    (kM[lI(0x18bc)] = lI(0x224)),
    (kM["MelonSlice"] = lI(0x18fd)),
    (kM[lI(0x193d)] = lI(0x634)),
    (kM[lI(0x900)] = lI(0x12ec)),
    (kM[lI(0x155c)] = lI(0x8ad)),
    (kM[lI(0x11c5)] = lI(0x1625)),
    (kM[
      "MojangBannerPattern"
    ] = lI(0x28a)),
    (kM[lI(0xe55)] = lI(0xdf8)),
    (kM[lI(0x1451)] = lI(0xe39)),
    (kM["MossCarpet"] = lI(0x2b4)),
    (kM["MossyCobblestone"] =
      lI(0x1c3)),
    (kM[lI(0x16da)] =
      "minecraft:mossy_cobblestone_slab"),
    (kM[lI(0x47a)] =
      "minecraft:mossy_cobblestone_stairs"),
    (kM[
      "MossyCobblestoneWall"
    ] = lI(0xdad)),
    (kM[lI(0x6fc)] = lI(0x8cc)),
    (kM[lI(0xd04)] = lI(0xf00)),
    (kM[lI(0x1503)] = lI(0xd91)),
    (kM[lI(0x372)] = lI(0x183d)),
    (kM[lI(0xda7)] = lI(0x1528)),
    (kM[lI(0xc93)] = lI(0x1468)),
    (kM[lI(0x16ab)] = lI(0x1086)),
    (kM["MudBrickStairs"] =
      lI(0xe6d)),
    (kM[lI(0xe11)] = lI(0x1072)),
    (kM[lI(0x104c)] = lI(0xba3)),
    (kM[lI(0x8ae)] =
      "minecraft:muddy_mangrove_roots"),
    (kM["MuleSpawnEgg"] = lI(0x1189)),
    (kM[lI(0xce5)] =
      "minecraft:mushroom_stem"),
    (kM[lI(0x1541)] = lI(0xd3f)),
    (kM[lI(0xefd)] = lI(0x10d8)),
    (kM["MusicDisc13"] = lI(0xf76)),
    (kM[lI(0x618)] = lI(0xa77)),
    (kM["MusicDiscBlocks"] =
      lI(0xbd7)),
    (kM[lI(0x44b)] = lI(0xb3a)),
    (kM["MusicDiscChirp"] =
      lI(0xfe9)),
    (kM[lI(0xb65)] = lI(0x1112)),
    (kM[
      "MusicDiscCreatorMusicBox"
    ] = lI(0x3b9)),
    (kM[lI(0xd35)] = lI(0x500)),
    (kM[
      "MusicDiscLavaChicken"
    ] =
      "minecraft:music_disc_lava_chicken"),
    (kM[lI(0x148f)] = lI(0x14bd)),
    (kM["MusicDiscMellohi"] =
      "minecraft:music_disc_mellohi"),
    (kM[lI(0x3af)] = lI(0xdd3)),
    (kM[lI(0x16cc)] = lI(0x12c9)),
    (kM[lI(0xaa3)] = lI(0x157f)),
    (kM[lI(0x1038)] = lI(0xe62)),
    (kM[lI(0x124d)] = lI(0x108a)),
    (kM["MusicDiscStrad"] =
      "minecraft:music_disc_strad"),
    (kM[lI(0x90d)] = lI(0x773)),
    (kM["MusicDiscWait"] = lI(0x2e2)),
    (kM[lI(0x15a9)] = lI(0x14d7)),
    (kM[lI(0x1360)] = lI(0xcfe)),
    (kM[lI(0x5a8)] = lI(0x13dd)),
    (kM["NameTag"] = lI(0xbb9)),
    (kM["NautilusShell"] =
      "minecraft:nautilus_shell"),
    (kM["NautilusSpawnEgg"] =
      lI(0x18b2)),
    (kM[lI(0x449)] = lI(0x51e)),
    (kM[lI(0x90e)] =
      "minecraft:nether_brick_fence"),
    (kM[lI(0xa41)] = lI(0xaad)),
    (kM[lI(0xd58)] = lI(0xa54)),
    (kM[lI(0xb95)] = lI(0x14de)),
    (kM[lI(0x1514)] = lI(0x2c3)),
    (kM[lI(0xcd3)] = lI(0x2dc)),
    (kM["NetherStar"] =
      "minecraft:nether_star"),
    (kM[lI(0x1767)] = lI(0x13e7)),
    (kM[lI(0xabc)] =
      "minecraft:nether_wart_block"),
    (kM[lI(0x11f8)] =
      "minecraft:netherbrick"),
    (kM[lI(0x9fc)] = lI(0x1136)),
    (kM[lI(0x15be)] = lI(0xc44)),
    (kM[lI(0xdb7)] = lI(0x294)),
    (kM[lI(0x53b)] = lI(0xbae)),
    (kM["NetheriteHelmet"] =
      lI(0x627)),
    (kM[lI(0x444)] = lI(0x9ef)),
    (kM[
      "NetheriteHorseArmor"
    ] = lI(0x1fe)),
    (kM[lI(0xf5e)] = lI(0x1249)),
    (kM[lI(0x142b)] = lI(0x145a)),
    (kM[lI(0xe46)] = lI(0x1268)),
    (kM[lI(0xab9)] = lI(0x1232)),
    (kM[lI(0xcd0)] = lI(0x6bb)),
    (kM[lI(0x8d3)] = lI(0xf78)),
    (kM[lI(0x63f)] = lI(0x165a)),
    (kM[lI(0xc38)] =
      "minecraft:netherite_sword"),
    (kM[lI(0xb77)] =
      "minecraft:netherite_upgrade_smithing_template"),
    (kM[lI(0x5d8)] = lI(0xd1c)),
    (kM["NormalStoneSlab"] =
      lI(0x15c2)),
    (kM[lI(0x16a8)] = lI(0x836)),
    (kM[lI(0x5e1)] = lI(0xc41)),
    (kM[lI(0x1893)] = lI(0xdd0)),
    (kM["OakChestBoat"] =
      "minecraft:oak_chest_boat"),
    (kM[lI(0x792)] =
      "minecraft:oak_fence"),
    (kM[lI(0x109e)] = lI(0xabd)),
    (kM[lI(0x486)] = lI(0x10e9)),
    (kM[lI(0x12e1)] =
      "minecraft:oak_log"),
    (kM[lI(0x6d3)] =
      "minecraft:oak_planks"),
    (kM[lI(0x129d)] =
      "minecraft:oak_sapling"),
    (kM[lI(0x1874)] = lI(0x1464)),
    (kM[lI(0x1335)] =
      "minecraft:oak_sign"),
    (kM[lI(0x77e)] = lI(0xa2b)),
    (kM[lI(0x105a)] = lI(0xb59)),
    (kM[lI(0x309)] =
      "minecraft:oak_wood"),
    (kM[lI(0x6da)] =
      "minecraft:observer"),
    (kM[lI(0xd50)] = lI(0xc94)),
    (kM[lI(0x737)] = lI(0x73d)),
    (kM["OchreFroglight"] =
      lI(0x11cf)),
    (kM[lI(0x6aa)] = lI(0x13cd)),
    (kM[lI(0x64e)] = lI(0x11b9)),
    (kM[lI(0x122c)] = lI(0x17d1)),
    (kM["OrangeBundle"] = lI(0x12f2)),
    (kM[lI(0x899)] = lI(0x849)),
    (kM[lI(0xaee)] = lI(0x1266)),
    (kM[lI(0x10e1)] = lI(0x64d)),
    (kM[lI(0x16b7)] =
      "minecraft:orange_concrete_powder"),
    (kM[lI(0x404)] =
      "minecraft:orange_dye"),
    (kM[lI(0xb57)] = lI(0x1416)),
    (kM["OrangeHarness"] = lI(0x9a1)),
    (kM["OrangeShulkerBox"] =
      lI(0xb62)),
    (kM[
      "OrangeStainedGlass"
    ] =
      "minecraft:orange_stained_glass"),
    (kM[
      "OrangeStainedGlassPane"
    ] = lI(0xff2)),
    (kM["OrangeTerracotta"] =
      lI(0x42e)),
    (kM[lI(0x4e9)] = lI(0x2a6)),
    (kM["OrangeWool"] = lI(0x1334)),
    (kM["OxeyeDaisy"] = lI(0x1676)),
    (kM[
      "OxidizedChiseledCopper"
    ] = lI(0x187d)),
    (kM["OxidizedCopper"] =
      "minecraft:oxidized_copper"),
    (kM[
      "OxidizedCopperBars"
    ] = lI(0xbab)),
    (kM[lI(0x55e)] =
      "minecraft:oxidized_copper_bulb"),
    (kM[
      "OxidizedCopperChain"
    ] = lI(0xaef)),
    (kM[
      "OxidizedCopperChest"
    ] = lI(0x114b)),
    (kM[
      "OxidizedCopperDoor"
    ] = lI(0x2a4)),
    (kM[lI(0xcd6)] =
      "minecraft:oxidized_copper_golem_statue"),
    (kM[
      "OxidizedCopperGrate"
    ] =
      "minecraft:oxidized_copper_grate"),
    (kM[
      "OxidizedCopperLantern"
    ] = lI(0x986)),
    (kM[lI(0x1748)] = lI(0x791)),
    (kM[lI(0x136b)] = lI(0x1b7)),
    (kM[
      "OxidizedCutCopperSlab"
    ] = lI(0x1328)),
    (kM[lI(0x1633)] = lI(0x98f)),
    (kM[lI(0x16b9)] =
      "minecraft:oxidized_lightning_rod"),
    (kM[lI(0x388)] = lI(0xfe0)),
    (kM[lI(0x13ba)] = lI(0x118c)),
    (kM["Painting"] = lI(0xbe8)),
    (kM["PaleHangingMoss"] =
      lI(0x146b)),
    (kM[lI(0x11b3)] = lI(0x8e4)),
    (kM[lI(0x639)] = lI(0x4c9)),
    (kM[lI(0x932)] = lI(0xb9a)),
    (kM[lI(0x180b)] =
      "minecraft:pale_oak_button"),
    (kM[lI(0x8f0)] = lI(0x2be)),
    (kM[lI(0x1318)] = lI(0x479)),
    (kM["PaleOakFence"] = lI(0x11a5)),
    (kM[lI(0x55f)] = lI(0x17c6)),
    (kM[
      "PaleOakHangingSign"
    ] = lI(0x1004)),
    (kM[lI(0x78a)] = lI(0xc18)),
    (kM["PaleOakLog"] = lI(0xc33)),
    (kM[lI(0x1277)] = lI(0x160d)),
    (kM[lI(0x102d)] =
      "minecraft:pale_oak_pressure_plate"),
    (kM[lI(0x171e)] = lI(0x1383)),
    (kM[lI(0xb7c)] = lI(0x642)),
    (kM[lI(0x32f)] = lI(0x4a2)),
    (kM[lI(0x881)] = lI(0xca2)),
    (kM[lI(0x13eb)] = lI(0x5ae)),
    (kM[lI(0x858)] = lI(0x1824)),
    (kM[lI(0x565)] = lI(0xd48)),
    (kM[lI(0xc73)] = lI(0xf9e)),
    (kM["Paper"] = lI(0x1863)),
    (kM["ParchedSpawnEgg"] =
      lI(0x18a9)),
    (kM[lI(0x9fd)] = lI(0x145d)),
    (kM[lI(0x93d)] =
      "minecraft:pearlescent_froglight"),
    (kM[lI(0x1511)] = lI(0xdf3)),
    (kM["PetrifiedOakSlab"] =
      lI(0x862)),
    (kM[lI(0xb58)] = lI(0x184b)),
    (kM[lI(0xc14)] = lI(0x186c)),
    (kM[lI(0x8a5)] =
      "minecraft:pig_spawn_egg"),
    (kM[lI(0x1382)] =
      "minecraft:piglin_banner_pattern"),
    (kM[lI(0x841)] = lI(0x10c9)),
    (kM[lI(0x130f)] = lI(0x43e)),
    (kM[lI(0xfdd)] = lI(0x2db)),
    (kM[lI(0xff5)] = lI(0xf3b)),
    (kM["PinkBundle"] = lI(0xd99)),
    (kM[lI(0xcc0)] =
      "minecraft:pink_candle"),
    (kM[lI(0x6d4)] = lI(0x13ef)),
    (kM[lI(0x15ca)] = lI(0x57e)),
    (kM[lI(0x1845)] = lI(0x13e8)),
    (kM[lI(0x1048)] = lI(0x1544)),
    (kM[
      "PinkGlazedTerracotta"
    ] = lI(0x173)),
    (kM[lI(0x11c4)] = lI(0x13a4)),
    (kM[lI(0xa9a)] = lI(0xcc1)),
    (kM["PinkShulkerBox"] =
      lI(0x13ff)),
    (kM[lI(0x5ef)] = lI(0x1932)),
    (kM[lI(0xeb3)] = lI(0x9ba)),
    (kM[lI(0x7b3)] = lI(0xe4c)),
    (kM[lI(0x13de)] = lI(0x762)),
    (kM[lI(0x15fd)] = lI(0xc71)),
    (kM["Piston"] = lI(0xb00)),
    (kM["PitcherPlant"] =
      "minecraft:pitcher_plant"),
    (kM["PitcherPod"] = lI(0x748)),
    (kM[lI(0xd10)] =
      "minecraft:player_head"),
    (kM[
      "PlentyPotterySherd"
    ] = lI(0xaa6)),
    (kM[lI(0xb86)] = lI(0x1325)),
    (kM[lI(0x6b2)] = lI(0xc2a)),
    (kM[lI(0x1670)] = lI(0x14a8)),
    (kM[lI(0x1484)] =
      "minecraft:polar_bear_spawn_egg"),
    (kM[lI(0x299)] = lI(0x3a5)),
    (kM[lI(0x1521)] = lI(0x1006)),
    (kM[lI(0x4e7)] = lI(0x695)),
    (kM[lI(0x503)] = lI(0x64b)),
    (kM[lI(0x753)] =
      "minecraft:polished_blackstone"),
    (kM[lI(0x17b2)] = lI(0x167c)),
    (kM[lI(0x178d)] =
      "minecraft:polished_blackstone_brick_stairs"),
    (kM[lI(0x1668)] = lI(0x139a)),
    (kM[lI(0xbfe)] =
      "minecraft:polished_blackstone_bricks"),
    (kM[lI(0x7da)] = lI(0x124c)),
    (kM[lI(0x687)] = lI(0x9d6)),
    (kM[lI(0x88a)] = lI(0x429)),
    (kM[
      "PolishedBlackstoneStairs"
    ] =
      "minecraft:polished_blackstone_stairs"),
    (kM[lI(0xbee)] = lI(0x1882)),
    (kM[lI(0x163e)] =
      "minecraft:polished_deepslate"),
    (kM[lI(0x112d)] = lI(0x1404)),
    (kM[lI(0x1211)] = lI(0xae8)),
    (kM[lI(0x11d8)] =
      "minecraft:polished_deepslate_wall"),
    (kM[lI(0x5f1)] =
      "minecraft:polished_diorite"),
    (kM[lI(0x16bf)] = lI(0x1707)),
    (kM[lI(0xe4b)] = lI(0xa2e)),
    (kM[lI(0x1802)] =
      "minecraft:polished_granite"),
    (kM[lI(0x810)] = lI(0x1199)),
    (kM[
      "PolishedGraniteStairs"
    ] = lI(0x973)),
    (kM[lI(0x241)] = lI(0xd6c)),
    (kM[lI(0x1755)] = lI(0x1120)),
    (kM[lI(0x69c)] = lI(0x9e7)),
    (kM["PolishedTuffWall"] =
      lI(0xc1b)),
    (kM[lI(0x104b)] = lI(0xf21)),
    (kM[lI(0x15bb)] = lI(0x117f)),
    (kM["Porkchop"] = lI(0xae5)),
    (kM[lI(0xb37)] =
      "minecraft:potato"),
    (kM[lI(0xa0c)] = lI(0xb61)),
    (kM[lI(0x1068)] =
      "minecraft:powder_snow_bucket"),
    (kM["Prismarine"] = lI(0x18f8)),
    (kM[
      "PrismarineBrickSlab"
    ] = lI(0x24a)),
    (kM[lI(0x13d6)] =
      "minecraft:prismarine_bricks"),
    (kM[
      "PrismarineBricksStairs"
    ] =
      "minecraft:prismarine_bricks_stairs"),
    (kM[lI(0x1402)] = lI(0x133c)),
    (kM["PrismarineShard"] =
      lI(0x745)),
    (kM[lI(0xe0f)] = lI(0x16f7)),
    (kM["PrismarineStairs"] =
      lI(0xf7f)),
    (kM[lI(0xd3e)] = lI(0xbf1)),
    (kM[lI(0xcfd)] = lI(0x11dc)),
    (kM[lI(0xd45)] = lI(0x1230)),
    (kM["PufferfishBucket"] =
      "minecraft:pufferfish_bucket"),
    (kM[
      "PufferfishSpawnEgg"
    ] = lI(0xc07)),
    (kM[lI(0x22c)] = lI(0x12e8)),
    (kM[lI(0x1106)] = lI(0x1523)),
    (kM[lI(0xd1a)] = lI(0xd17)),
    (kM["PurpleBundle"] = lI(0xf42)),
    (kM[lI(0x17aa)] = lI(0xc37)),
    (kM[lI(0xdc9)] = lI(0x80c)),
    (kM[lI(0x6fb)] = lI(0x589)),
    (kM[lI(0x160a)] = lI(0x1492)),
    (kM["PurpleDye"] = lI(0x94a)),
    (kM[lI(0xfeb)] = lI(0xd94)),
    (kM[lI(0x1131)] = lI(0x11f0)),
    (kM["PurpleShulkerBox"] =
      lI(0x631)),
    (kM[lI(0x1590)] = lI(0x9c5)),
    (kM[lI(0x650)] = lI(0x6ef)),
    (kM[lI(0x176)] = lI(0x3ae)),
    (kM[lI(0x7ba)] = lI(0xa17)),
    (kM[lI(0x177d)] = lI(0x637)),
    (kM[lI(0x16fd)] = lI(0x67d)),
    (kM[lI(0x10bb)] =
      "minecraft:purpur_slab"),
    (kM["PurpurStairs"] = lI(0x17f6)),
    (kM["Quartz"] =
      "minecraft:quartz"),
    (kM[lI(0xae2)] = lI(0xe40)),
    (kM[lI(0x16e3)] =
      "minecraft:quartz_bricks"),
    (kM[lI(0x795)] = lI(0x53d)),
    (kM[lI(0x16e2)] =
      "minecraft:quartz_pillar"),
    (kM[lI(0x2b3)] = lI(0xee0)),
    (kM[lI(0x992)] = lI(0x105d)),
    (kM["Rabbit"] = lI(0x2d1)),
    (kM[lI(0x5a2)] = lI(0xe87)),
    (kM[lI(0x147f)] =
      "minecraft:rabbit_hide"),
    (kM["RabbitSpawnEgg"] =
      lI(0x11ed)),
    (kM[lI(0x13b0)] = lI(0x378)),
    (kM[lI(0x13a5)] = lI(0x187c)),
    (kM[
      "RaiserArmorTrimSmithingTemplate"
    ] = lI(0x151a)),
    (kM["RavagerSpawnEgg"] =
      lI(0x135e)),
    (kM["RawCopper"] = lI(0xa03)),
    (kM[lI(0xd6a)] = lI(0x59d)),
    (kM[lI(0x82a)] = lI(0x15da)),
    (kM[lI(0x14e2)] =
      "minecraft:raw_gold_block"),
    (kM[lI(0x120d)] = lI(0x633)),
    (kM[lI(0x37d)] = lI(0xe2f)),
    (kM[lI(0x1620)] =
      "minecraft:recovery_compass"),
    (kM[lI(0x4fd)] =
      "minecraft:red_bundle"),
    (kM[lI(0xde0)] = lI(0x183b)),
    (kM[lI(0x2f9)] =
      "minecraft:red_carpet"),
    (kM[lI(0xfc0)] = lI(0xc47)),
    (kM[lI(0x592)] = lI(0xa22)),
    (kM[lI(0x9b7)] = lI(0x26a)),
    (kM[lI(0x11da)] = lI(0x12f6)),
    (kM[lI(0x1316)] = lI(0x8d5)),
    (kM[lI(0xc62)] = lI(0x7d2)),
    (kM[lI(0xfc6)] = lI(0xf70)),
    (kM[lI(0x4fa)] =
      "minecraft:red_nether_brick"),
    (kM[lI(0xfab)] = lI(0x100a)),
    (kM[lI(0x103a)] = lI(0x5ed)),
    (kM[lI(0x16a)] = lI(0xcb2)),
    (kM["RedSand"] = lI(0x3d2)),
    (kM[lI(0x1157)] = lI(0x719)),
    (kM[lI(0xddd)] = lI(0x371)),
    (kM[lI(0x574)] = lI(0x2b6)),
    (kM[lI(0x313)] = lI(0x8f7)),
    (kM["RedShulkerBox"] = lI(0x176e)),
    (kM[lI(0x70c)] =
      "minecraft:red_stained_glass"),
    (kM[lI(0xbb5)] = lI(0x1d2)),
    (kM[lI(0xfdf)] =
      "minecraft:red_terracotta"),
    (kM[lI(0x16af)] = lI(0xaca)),
    (kM[lI(0x38a)] = lI(0x3ad)),
    (kM[lI(0x766)] = lI(0x817)),
    (kM[lI(0x21a)] = lI(0x1126)),
    (kM[lI(0xb1f)] =
      "minecraft:redstone_lamp"),
    (kM["RedstoneOre"] =
      "minecraft:redstone_ore"),
    (kM[lI(0x11c8)] = lI(0x266)),
    (kM[lI(0x45c)] = lI(0x4b3)),
    (kM["Repeater"] = lI(0x12f8)),
    (kM[lI(0x9b8)] = lI(0x1576)),
    (kM["ResinBlock"] = lI(0xbeb)),
    (kM[lI(0x62c)] = lI(0xdcf)),
    (kM[lI(0x14d3)] =
      "minecraft:resin_brick_slab"),
    (kM["ResinBrickStairs"] =
      lI(0x19f)),
    (kM["ResinBrickWall"] =
      lI(0xbdc)),
    (kM[lI(0x9b2)] = lI(0x17d7)),
    (kM["ResinClump"] = lI(0x1da)),
    (kM[lI(0x988)] = lI(0x13f5)),
    (kM[lI(0x11d7)] = lI(0xd16)),
    (kM[lI(0x504)] =
      "minecraft:rose_bush"),
    (kM[lI(0x33e)] =
      "minecraft:rotten_flesh"),
    (kM["Saddle"] = lI(0x1096)),
    (kM["Salmon"] = lI(0x140d)),
    (kM[lI(0x153f)] = lI(0xc97)),
    (kM[lI(0x127c)] = lI(0xfad)),
    (kM[lI(0x16de)] = lI(0x9d0)),
    (kM[lI(0x1d8)] = lI(0x1922)),
    (kM[lI(0x845)] =
      "minecraft:sandstone_slab"),
    (kM[lI(0xded)] = lI(0x18c)),
    (kM[lI(0x10a2)] = lI(0x13b1)),
    (kM[lI(0x4be)] = lI(0x55c)),
    (kM[
      "ScrapePotterySherd"
    ] = lI(0x4f4)),
    (kM[lI(0x9db)] = lI(0x86f)),
    (kM["SculkCatalyst"] = lI(0x1538)),
    (kM[lI(0x741)] = lI(0x184d)),
    (kM[lI(0xdbb)] =
      "minecraft:sculk_shrieker"),
    (kM[lI(0x1729)] = lI(0x1862)),
    (kM[lI(0x13e1)] = lI(0x1204)),
    (kM["SeaPickle"] = lI(0xa59)),
    (kM[lI(0x10ab)] = lI(0x5ca)),
    (kM[lI(0x148e)] = lI(0x13c5)),
    (kM[
      "ShaperArmorTrimSmithingTemplate"
    ] = lI(0xab8)),
    (kM[lI(0x1734)] = lI(0x1754)),
    (kM[lI(0x9af)] =
      "minecraft:shears"),
    (kM[lI(0xcc6)] =
      "minecraft:sheep_spawn_egg"),
    (kM[lI(0x7a1)] = lI(0x5e6)),
    (kM[lI(0x1884)] = lI(0x82b)),
    (kM[lI(0x163b)] = lI(0x14e9)),
    (kM[lI(0xfcb)] = lI(0x1079)),
    (kM["Shroomlight"] = lI(0xe72)),
    (kM["ShulkerShell"] =
      "minecraft:shulker_shell"),
    (kM["ShulkerSpawnEgg"] =
      lI(0xf8b)),
    (kM[lI(0xae1)] = lI(0x9bc)),
    (kM[
      "SilverGlazedTerracotta"
    ] = lI(0x131b)),
    (kM[
      "SilverfishSpawnEgg"
    ] = lI(0xfd0)),
    (kM[lI(0x8c6)] = lI(0x1db)),
    (kM[lI(0x192a)] = lI(0x1526)),
    (kM[lI(0x1716)] = lI(0x3fa)),
    (kM[lI(0x1282)] =
      "minecraft:skull_banner_pattern"),
    (kM[lI(0x357)] = lI(0xdaf)),
    (kM[lI(0xe09)] = lI(0x1256)),
    (kM[lI(0x165)] = lI(0x156e)),
    (kM[lI(0xee2)] = lI(0xfd5)),
    (kM[lI(0xb0f)] =
      "minecraft:small_amethyst_bud"),
    (kM[lI(0x16fa)] = lI(0x36f)),
    (kM[lI(0xcd8)] = lI(0x685)),
    (kM[lI(0xdb9)] = lI(0x139c)),
    (kM[lI(0x12b1)] = lI(0x141b)),
    (kM[lI(0x17fa)] = lI(0xe00)),
    (kM["SmoothQuartzSlab"] =
      lI(0xdda)),
    (kM[lI(0xcdf)] = lI(0x315)),
    (kM[lI(0x55d)] = lI(0x3b1)),
    (kM[lI(0x175b)] =
      "minecraft:smooth_red_sandstone_slab"),
    (kM[lI(0x101d)] =
      "minecraft:smooth_red_sandstone_stairs"),
    (kM[lI(0x718)] = lI(0xd71)),
    (kM[lI(0xe9b)] = lI(0x1170)),
    (kM[lI(0x109a)] =
      "minecraft:smooth_sandstone_stairs"),
    (kM[lI(0x666)] =
      "minecraft:smooth_stone"),
    (kM["SmoothStoneSlab"] =
      lI(0xc22)),
    (kM[lI(0x1537)] = lI(0x1449)),
    (kM["SnifferSpawnEgg"] =
      lI(0x10bd)),
    (kM[lI(0xc5b)] =
      "minecraft:snort_pottery_sherd"),
    (kM[lI(0x8d6)] =
      "minecraft:snout_armor_trim_smithing_template"),
    (kM[lI(0x8dc)] = lI(0xa70)),
    (kM[lI(0x824)] = lI(0x8f2)),
    (kM[lI(0xed6)] = lI(0x1745)),
    (kM["Snowball"] = lI(0xefc)),
    (kM[lI(0xbc0)] = lI(0x3b0)),
    (kM[lI(0x50d)] = lI(0xd96)),
    (kM[lI(0x1835)] =
      "minecraft:soul_sand"),
    (kM[lI(0xf64)] = lI(0x159e)),
    (kM["SoulTorch"] = lI(0x18d7)),
    (kM[lI(0x14c2)] = lI(0x18e9)),
    (kM["SpiderSpawnEgg"] =
      "minecraft:spider_spawn_egg"),
    (kM[
      "SpireArmorTrimSmithingTemplate"
    ] =
      "minecraft:spire_armor_trim_smithing_template"),
    (kM["SplashPotion"] = lI(0xbce)),
    (kM[lI(0x832)] = lI(0x3d5)),
    (kM[lI(0x190c)] =
      "minecraft:spore_blossom"),
    (kM[lI(0x337)] = lI(0x4eb)),
    (kM["SpruceButton"] = lI(0x172a)),
    (kM[lI(0x285)] = lI(0x868)),
    (kM[lI(0x17e8)] =
      "minecraft:spruce_door"),
    (kM[lI(0x1c6)] = lI(0xd7b)),
    (kM[lI(0xd3a)] = lI(0x9ff)),
    (kM[
      "SpruceHangingSign"
    ] =
      "minecraft:spruce_hanging_sign"),
    (kM[lI(0x1841)] = lI(0x1300)),
    (kM[lI(0x138a)] = lI(0x1542)),
    (kM["SprucePlanks"] = lI(0x3b2)),
    (kM[
      "SprucePressurePlate"
    ] = lI(0x1638)),
    (kM[lI(0x116c)] = lI(0x108f)),
    (kM[lI(0xb4b)] = lI(0x41f)),
    (kM[lI(0x53e)] = lI(0xf04)),
    (kM[lI(0xb03)] = lI(0xa52)),
    (kM["SpruceStairs"] =
      "minecraft:spruce_stairs"),
    (kM["SpruceTrapdoor"] =
      lI(0x16c0)),
    (kM[lI(0xade)] = lI(0x4b5)),
    (kM[lI(0xe38)] =
      "minecraft:spyglass"),
    (kM["SquidSpawnEgg"] = lI(0x1692)),
    (kM[lI(0x1434)] =
      "minecraft:stick"),
    (kM[lI(0xaae)] = lI(0x8bd)),
    (kM[lI(0x7e2)] =
      "minecraft:stone"),
    (kM[lI(0x1a7)] = lI(0x4ce)),
    (kM[lI(0x1655)] = lI(0x104d)),
    (kM["StoneBrickStairs"] =
      lI(0x1222)),
    (kM[lI(0xafe)] = lI(0x1711)),
    (kM["StoneBricks"] = lI(0x15e4)),
    (kM["StoneButton"] = lI(0x5bd)),
    (kM[lI(0x4fe)] =
      "minecraft:stone_hoe"),
    (kM[lI(0x173e)] = lI(0x3d1)),
    (kM[
      "StonePressurePlate"
    ] = lI(0x10ff)),
    (kM[lI(0xb39)] = lI(0xeb6)),
    (kM[lI(0x1f0)] = lI(0x591)),
    (kM[lI(0xc0b)] = lI(0x15c6)),
    (kM["StoneSword"] = lI(0x5ac)),
    (kM["StonecutterBlock"] =
      "minecraft:stonecutter_block"),
    (kM["StraySpawnEgg"] = lI(0xe82)),
    (kM[lI(0xcf8)] = lI(0xc56)),
    (kM["String"] = lI(0x1856)),
    (kM[
      "StrippedAcaciaLog"
    ] = lI(0x6fe)),
    (kM[lI(0xd7e)] =
      "minecraft:stripped_acacia_wood"),
    (kM[lI(0x11c0)] =
      "minecraft:stripped_bamboo_block"),
    (kM[lI(0x48b)] = lI(0x1be)),
    (kM[lI(0x18ba)] = lI(0xb48)),
    (kM[lI(0xbc3)] = lI(0x1901)),
    (kM[lI(0x13e2)] = lI(0x2fb)),
    (kM[
      "StrippedCrimsonHyphae"
    ] = lI(0x436)),
    (kM[lI(0xce8)] = lI(0x477)),
    (kM[lI(0x14ff)] = lI(0xbd4)),
    (kM[lI(0x181a)] = lI(0x23a)),
    (kM[lI(0x18c4)] = lI(0x1271)),
    (kM[lI(0xc7e)] = lI(0xf3c)),
    (kM[
      "StrippedMangroveLog"
    ] = lI(0x8d0)),
    (kM[lI(0x1035)] = lI(0xd98)),
    (kM[lI(0x1187)] = lI(0xe93)),
    (kM[lI(0x1234)] = lI(0x1101)),
    (kM[lI(0xe6b)] = lI(0xd87)),
    (kM[
      "StrippedPaleOakWood"
    ] = lI(0x392)),
    (kM[lI(0xe68)] =
      "minecraft:stripped_spruce_log"),
    (kM[lI(0x7fa)] = lI(0x1287)),
    (kM[lI(0xee1)] = lI(0xc7f)),
    (kM[
      "StrippedWarpedStem"
    ] =
      "minecraft:stripped_warped_stem"),
    (kM[lI(0x239)] = lI(0x434)),
    (kM[lI(0xbd1)] = lI(0x136c)),
    (kM["Sugar"] =
      "minecraft:sugar"),
    (kM["SugarCane"] =
      "minecraft:sugar_cane"),
    (kM["Sunflower"] = lI(0x14cc)),
    (kM[lI(0x2b1)] =
      "minecraft:suspicious_gravel"),
    (kM["SuspiciousSand"] =
      lI(0x5e0)),
    (kM["SuspiciousStew"] =
      lI(0x14f6)),
    (kM[lI(0xe08)] = lI(0x137d)),
    (kM[lI(0x192)] =
      "minecraft:tadpole_bucket"),
    (kM[lI(0xc43)] =
      "minecraft:tadpole_spawn_egg"),
    (kM[lI(0xf56)] =
      "minecraft:tall_dry_grass"),
    (kM[lI(0xb89)] = lI(0x18e6)),
    (kM[lI(0x16e9)] = lI(0x178)),
    (kM[lI(0x1588)] = lI(0x460)),
    (kM[lI(0x2ee)] =
      "minecraft:tinted_glass"),
    (kM["Tnt"] = lI(0x53f)),
    (kM["TntMinecart"] =
      "minecraft:tnt_minecart"),
    (kM[lI(0x4b7)] =
      "minecraft:torch"),
    (kM[lI(0x17c)] = lI(0x218)),
    (kM[lI(0x1010)] = lI(0x782)),
    (kM[lI(0xe12)] =
      "minecraft:totem_of_undying"),
    (kM[
      "TraderLlamaSpawnEgg"
    ] = lI(0xe8d)),
    (kM[lI(0x69a)] =
      "minecraft:trapdoor"),
    (kM[lI(0xf8c)] =
      "minecraft:trapped_chest"),
    (kM["TrialKey"] = lI(0xdff)),
    (kM[lI(0x15f0)] = lI(0x107d)),
    (kM[lI(0xa0a)] = lI(0xaf5)),
    (kM["TripwireHook"] = lI(0x3ac)),
    (kM[lI(0x18b)] =
      "minecraft:tropical_fish"),
    (kM[lI(0xec5)] =
      "minecraft:tropical_fish_bucket"),
    (kM[lI(0x10c3)] = lI(0x15bf)),
    (kM["TubeCoral"] = lI(0x7aa)),
    (kM[lI(0x917)] = lI(0x648)),
    (kM[lI(0x61c)] = lI(0x38c)),
    (kM[lI(0x1201)] = lI(0x904)),
    (kM[lI(0xf20)] = lI(0x16e6)),
    (kM[lI(0x1649)] = lI(0x14b1)),
    (kM[lI(0x1310)] = lI(0xe2c)),
    (kM[lI(0x1e0)] = lI(0xba0)),
    (kM["TuffSlab"] = lI(0x1021)),
    (kM[lI(0x1214)] = lI(0x925)),
    (kM[lI(0xd11)] = lI(0x441)),
    (kM[lI(0xc17)] = lI(0x8fe)),
    (kM[lI(0xc16)] = lI(0xc53)),
    (kM[lI(0x14cf)] = lI(0x6ba)),
    (kM["TurtleSpawnEgg"] =
      "minecraft:turtle_spawn_egg"),
    (kM[lI(0x3de)] =
      "minecraft:twisting_vines"),
    (kM["UndyedShulkerBox"] =
      "minecraft:undyed_shulker_box"),
    (kM["Vault"] = lI(0x1740)),
    (kM[lI(0xe7e)] = lI(0xc50)),
    (kM[
      "VexArmorTrimSmithingTemplate"
    ] = lI(0x279)),
    (kM[lI(0x1830)] = lI(0x1854)),
    (kM[lI(0xc9c)] =
      "minecraft:villager_spawn_egg"),
    (kM[lI(0x26c)] = lI(0x2bf)),
    (kM[lI(0x14c9)] = lI(0x164b)),
    (kM[lI(0x3a0)] =
      "minecraft:wandering_trader_spawn_egg"),
    (kM[lI(0xd5e)] = lI(0xcf6)),
    (kM[lI(0x10da)] = lI(0x6cf)),
    (kM[lI(0x261)] = lI(0x14ce)),
    (kM["WarpedDoor"] = lI(0x155a)),
    (kM[lI(0x1808)] =
      "minecraft:warped_fence"),
    (kM[lI(0x165e)] = lI(0x18f6)),
    (kM[lI(0x1134)] = lI(0x58b)),
    (kM[lI(0x1359)] = lI(0x13cb)),
    (kM[lI(0x14eb)] = lI(0x13f3)),
    (kM[lI(0x15b1)] = lI(0x778)),
    (kM[lI(0xf2f)] = lI(0xc24)),
    (kM[lI(0x1244)] = lI(0x1912)),
    (kM[lI(0xa29)] = lI(0x3f2)),
    (kM[lI(0x930)] = lI(0x920)),
    (kM[lI(0x43a)] = lI(0xba8)),
    (kM[lI(0xd69)] = lI(0x148c)),
    (kM["WarpedSlab"] = lI(0x181c)),
    (kM[lI(0x16c5)] = lI(0xb75)),
    (kM[lI(0xad1)] =
      "minecraft:warped_stem"),
    (kM["WarpedTrapdoor"] =
      lI(0x68a)),
    (kM[lI(0x8f9)] = lI(0xc00)),
    (kM[lI(0x11fe)] = lI(0x1207)),
    (kM[lI(0x8c9)] = lI(0x6bf)),
    (kM[lI(0x158f)] = lI(0x7cb)),
    (kM["WaxedCopper"] = lI(0x3bf)),
    (kM[lI(0x364)] =
      "minecraft:waxed_copper_bars"),
    (kM[lI(0xc55)] =
      "minecraft:waxed_copper_bulb"),
    (kM[lI(0x1235)] = lI(0x3ef)),
    (kM["WaxedCopperChest"] =
      "minecraft:waxed_copper_chest"),
    (kM[lI(0x124b)] =
      "minecraft:waxed_copper_door"),
    (kM[lI(0x1088)] = lI(0x1a0)),
    (kM[lI(0x152f)] =
      "minecraft:waxed_copper_grate"),
    (kM[lI(0x169c)] = lI(0x15e3)),
    (kM[
      "WaxedCopperTrapdoor"
    ] = lI(0x178c)),
    (kM["WaxedCutCopper"] =
      lI(0x758)),
    (kM[lI(0x1225)] =
      "minecraft:waxed_cut_copper_slab"),
    (kM[lI(0x5ff)] = lI(0xbdd)),
    (kM[lI(0x4c1)] =
      "minecraft:waxed_exposed_chiseled_copper"),
    (kM[lI(0x180a)] = lI(0x1130)),
    (kM[lI(0xfe1)] = lI(0x3aa)),
    (kM[lI(0x22e)] =
      "minecraft:waxed_exposed_copper_bulb"),
    (kM[lI(0xb45)] =
      "minecraft:waxed_exposed_copper_chain"),
    (kM[
      "WaxedExposedCopperChest"
    ] =
      "minecraft:waxed_exposed_copper_chest"),
    (kM[lI(0xfde)] = lI(0x1fc)),
    (kM[lI(0x8bb)] = lI(0x1751)),
    (kM[lI(0x156f)] = lI(0x118d)),
    (kM[lI(0xb53)] = lI(0x4a6)),
    (kM[lI(0x11a2)] = lI(0x15d6)),
    (kM[
      "WaxedExposedCutCopper"
    ] = lI(0x674)),
    (kM[lI(0xd8b)] = lI(0x342)),
    (kM[lI(0x1572)] =
      "minecraft:waxed_exposed_cut_copper_stairs"),
    (kM[lI(0x322)] =
      "minecraft:waxed_exposed_lightning_rod"),
    (kM[
      "WaxedLightningRod"
    ] = lI(0x1378)),
    (kM[lI(0x115c)] = lI(0xe2a)),
    (kM[lI(0x1a3)] =
      "minecraft:waxed_oxidized_copper"),
    (kM[
      "WaxedOxidizedCopperBars"
    ] = lI(0x1768)),
    (kM[
      "WaxedOxidizedCopperBulb"
    ] =
      "minecraft:waxed_oxidized_copper_bulb"),
    (kM[lI(0xf4d)] = lI(0x25b)),
    (kM[lI(0x189b)] =
      "minecraft:waxed_oxidized_copper_chest"),
    (kM[lI(0x1859)] =
      "minecraft:waxed_oxidized_copper_door"),
    (kM[lI(0x169e)] = lI(0x1ed)),
    (kM[lI(0x1418)] =
      "minecraft:waxed_oxidized_copper_grate"),
    (kM[lI(0x115a)] =
      "minecraft:waxed_oxidized_copper_lantern"),
    (kM[
      "WaxedOxidizedCopperTrapdoor"
    ] = lI(0x12d3)),
    (kM[
      "WaxedOxidizedCutCopper"
    ] = lI(0x5a0)),
    (kM[lI(0x1242)] = lI(0x897)),
    (kM[lI(0x2fe)] =
      "minecraft:waxed_oxidized_cut_copper_stairs"),
    (kM[lI(0xb55)] = lI(0x161f)),
    (kM[
      "WaxedWeatheredChiseledCopper"
    ] = lI(0x18b6)),
    (kM[lI(0x5b4)] = lI(0x13b4)),
    (kM[lI(0x1141)] =
      "minecraft:waxed_weathered_copper_bars"),
    (kM[lI(0x43d)] = lI(0x869)),
    (kM[lI(0x1730)] = lI(0x4a9)),
    (kM[lI(0x2c4)] = lI(0x90f)),
    (kM[lI(0x10c2)] = lI(0x11fa)),
    (kM[lI(0x838)] = lI(0xf29)),
    (kM[lI(0x1639)] =
      "minecraft:waxed_weathered_copper_grate"),
    (kM[lI(0xbcc)] = lI(0xc76)),
    (kM[lI(0x1481)] =
      "minecraft:waxed_weathered_copper_trapdoor"),
    (kM[lI(0xef1)] =
      "minecraft:waxed_weathered_cut_copper"),
    (kM[lI(0x4d9)] = lI(0x1909)),
    (kM[lI(0x15b0)] = lI(0x407)),
    (kM[
      "WaxedWeatheredLightningRod"
    ] = lI(0x390)),
    (kM[lI(0x42f)] = lI(0x11e8)),
    (kM[
      "WeatheredChiseledCopper"
    ] = lI(0x8b6)),
    (kM[lI(0x2e3)] =
      "minecraft:weathered_copper"),
    (kM[lI(0xd36)] = lI(0xd82)),
    (kM[lI(0xce4)] =
      "minecraft:weathered_copper_bulb"),
    (kM[
      "WeatheredCopperChain"
    ] =
      "minecraft:weathered_copper_chain"),
    (kM[lI(0x432)] =
      "minecraft:weathered_copper_chest"),
    (kM[
      "WeatheredCopperDoor"
    ] =
      "minecraft:weathered_copper_door"),
    (kM[lI(0x1470)] = lI(0x5d5)),
    (kM[lI(0x83d)] = lI(0x894)),
    (kM[lI(0x1928)] =
      "minecraft:weathered_copper_lantern"),
    (kM[
      "WeatheredCopperTrapdoor"
    ] =
      "minecraft:weathered_copper_trapdoor"),
    (kM[lI(0x9b6)] =
      "minecraft:weathered_cut_copper"),
    (kM[lI(0x5ce)] = lI(0xefe)),
    (kM[
      "WeatheredCutCopperStairs"
    ] =
      "minecraft:weathered_cut_copper_stairs"),
    (kM[
      "WeatheredLightningRod"
    ] = lI(0x64c)),
    (kM[lI(0x15ad)] = lI(0xa6c)),
    (kM[lI(0x82c)] = lI(0x87b)),
    (kM[lI(0xa8d)] = lI(0x393)),
    (kM["Wheat"] =
      "minecraft:wheat"),
    (kM[lI(0x17ad)] = lI(0x1123)),
    (kM["WhiteBundle"] = lI(0xc03)),
    (kM[lI(0x34c)] = lI(0x12db)),
    (kM[lI(0xa7e)] = lI(0x136a)),
    (kM[lI(0x697)] = lI(0x12f0)),
    (kM[lI(0x112c)] =
      "minecraft:white_concrete_powder"),
    (kM["WhiteDye"] = lI(0x8ce)),
    (kM[lI(0x5a9)] =
      "minecraft:white_glazed_terracotta"),
    (kM["WhiteHarness"] = lI(0x459)),
    (kM[lI(0x1049)] = lI(0x1532)),
    (kM[lI(0x183a)] =
      "minecraft:white_stained_glass"),
    (kM[lI(0x3f7)] =
      "minecraft:white_stained_glass_pane"),
    (kM[lI(0x12c5)] =
      "minecraft:white_terracotta"),
    (kM[lI(0xc39)] = lI(0x1600)),
    (kM[lI(0x10d9)] =
      "minecraft:white_wool"),
    (kM[lI(0x1224)] = lI(0x6e1)),
    (kM[lI(0x16dd)] =
      "minecraft:wildflowers"),
    (kM[lI(0x7b9)] = lI(0x1317)),
    (kM[lI(0x1093)] =
      "minecraft:witch_spawn_egg"),
    (kM["WitherRose"] = lI(0x11a4)),
    (kM[
      "WitherSkeletonSkull"
    ] = lI(0x524)),
    (kM[lI(0x1823)] =
      "minecraft:wither_skeleton_spawn_egg"),
    (kM["WitherSpawnEgg"] =
      lI(0x11ee)),
    (kM[lI(0x1400)] = lI(0x166c)),
    (kM["WolfSpawnEgg"] =
      "minecraft:wolf_spawn_egg"),
    (kM[lI(0xbe3)] = lI(0xa1d)),
    (kM["WoodenButton"] =
      "minecraft:wooden_button"),
    (kM[lI(0x98c)] = lI(0x83e)),
    (kM[lI(0x1336)] = lI(0x1146)),
    (kM[lI(0x170f)] = lI(0x181b)),
    (kM[lI(0x1291)] = lI(0x489)),
    (kM["WoodenShovel"] = lI(0x15bd)),
    (kM[lI(0x9ad)] =
      "minecraft:wooden_spear"),
    (kM[lI(0x185b)] = lI(0x190a)),
    (kM[lI(0x1601)] = lI(0x14b9)),
    (kM[lI(0xeb5)] =
      "minecraft:yellow_bundle"),
    (kM[lI(0x1102)] =
      "minecraft:yellow_candle"),
    (kM[lI(0xdd4)] =
      "minecraft:yellow_carpet"),
    (kM[lI(0x1694)] =
      "minecraft:yellow_concrete"),
    (kM[lI(0xc15)] = lI(0xf1f)),
    (kM[lI(0x739)] = lI(0x29f)),
    (kM[lI(0x20a)] = lI(0x150c)),
    (kM[lI(0xa5a)] = lI(0x756)),
    (kM[lI(0x1174)] = lI(0xf54)),
    (kM[lI(0xb06)] = lI(0xf3f)),
    (kM[lI(0x668)] =
      "minecraft:yellow_stained_glass_pane"),
    (kM[lI(0x1714)] = lI(0x15a8)),
    (kM[lI(0x84f)] = lI(0x86d)),
    (kM["ZoglinSpawnEgg"] =
      lI(0x127e)),
    (kM[lI(0x4ef)] = lI(0x386)),
    (kM[lI(0xaab)] = lI(0x616)),
    (kM[
      "ZombieNautilusSpawnEgg"
    ] = lI(0x11b0)),
    (kM[lI(0x6a0)] =
      "minecraft:zombie_pigman_spawn_egg"),
    (kM["ZombieSpawnEgg"] =
      "minecraft:zombie_spawn_egg"),
    (kM[
      "ZombieVillagerSpawnEgg"
    ] = lI(0x15cb)),
    kM
  ))(c0 || {}),
  c1 = ((kM) => (
    (kM["Consume"] = lI(0x1892)),
    (kM[lI(0xeb4)] = lI(0xeb4)),
    (kM["ThrownSplash"] = lI(0x861)),
    kM
  ))(c1 || {}),
  c2 = ((kM) => (
    (kM[lI(0x1050)] =
      "minecraft:awkward"),
    (kM[lI(0x5d3)] =
      "minecraft:fire_resistance"),
    (kM[lI(0x1569)] =
      "minecraft:harming"),
    (kM[lI(0x1513)] = lI(0x742)),
    (kM[lI(0x9e0)] = lI(0x4f2)),
    (kM[lI(0x132c)] =
      "minecraft:invisibility"),
    (kM[lI(0xe80)] = lI(0x1196)),
    (kM[lI(0x472)] =
      "minecraft:long_fire_resistance"),
    (kM[lI(0xf6c)] = lI(0x1192)),
    (kM[lI(0x643)] = lI(0x6cd)),
    (kM["LongMundane"] = lI(0x190)),
    (kM[lI(0x92f)] = lI(0x69b)),
    (kM[lI(0x11f9)] = lI(0x829)),
    (kM["LongRegeneration"] =
      "minecraft:long_regeneration"),
    (kM[lI(0x1876)] = lI(0x1139)),
    (kM[lI(0x103c)] = lI(0x118b)),
    (kM[lI(0x5e5)] = lI(0xf23)),
    (kM[lI(0x14db)] = lI(0x5df)),
    (kM["LongTurtleMaster"] =
      lI(0x172c)),
    (kM[
      "LongWaterBreathing"
    ] =
      "minecraft:long_water_breathing"),
    (kM[lI(0x843)] =
      "minecraft:long_weakness"),
    (kM[lI(0x99b)] = lI(0x790)),
    (kM[lI(0x59e)] =
      "minecraft:nightvision"),
    (kM["Oozing"] = lI(0x5c0)),
    (kM[lI(0xf83)] = lI(0xb79)),
    (kM[lI(0xe0e)] =
      "minecraft:regeneration"),
    (kM[lI(0xd02)] =
      "minecraft:slow_falling"),
    (kM["Slowness"] = lI(0x12a7)),
    (kM[lI(0xb21)] =
      "minecraft:strength"),
    (kM[lI(0x1145)] = lI(0x951)),
    (kM[lI(0xebe)] = lI(0x271)),
    (kM[lI(0x9ea)] = lI(0x7eb)),
    (kM[lI(0xa35)] =
      "minecraft:strong_poison"),
    (kM[lI(0x17bb)] = lI(0x14e4)),
    (kM[lI(0xa81)] = lI(0x12eb)),
    (kM["StrongStrength"] =
      lI(0x59c)),
    (kM[lI(0xff7)] =
      "minecraft:strong_swiftness"),
    (kM[lI(0x16f2)] = lI(0xaed)),
    (kM["Swiftness"] = lI(0xb29)),
    (kM["Thick"] = lI(0xe5a)),
    (kM[lI(0x14bf)] = lI(0x965)),
    (kM["Water"] = lI(0x14b8)),
    (kM["WaterBreathing"] =
      lI(0x8ab)),
    (kM[lI(0x1926)] = lI(0x183c)),
    (kM["Weaving"] = lI(0x54f)),
    (kM[lI(0x959)] = lI(0xa39)),
    (kM[lI(0x1108)] = lI(0x629)),
    kM
  ))(c2 || {}),
  c3 = class {
    ["registeredForms"] =
      new Map();
    async [lI(0xa28)](kM, kN, kO = !0x1, ...kQ) {
      const oK = lI;
      if (this[oK(0x12a4)]["has"](kN)) {
        let kR =
          this["registeredForms"][
            oK(0x2f2)
          ](kN);
        if (kR) {
          let kS = new kR(kM, ...kQ);
          if (kS[oK(0xb7b)]()) return kS[oK(0x353)](kO);
        }
      }
      return null;
    }
    ["getRegisteredFormIds"]() {
      const oL = lI;
      return [...this[oL(0x12a4)][oL(0x110e)]()];
    }
    [lI(0x1746)](kM, kN) {
      this["registeredForms"][
        "set"
      ](kM, kN);
    }
  },
  c4 = new c3();
import {
  InputPermissionCategory as c5,
  system as c6,
  world as c7,
} from "@minecraft/server";
import { ModalFormData as c8 } from "@minecraft/server-ui";
var c9 = class {
    [lI(0x1812)] = new WeakMap();
    [lI(0x26d)](kM, kN) {
      const oM = lI;
      let kO =
        this[
          "playerBlockedPermissions"
        ][oM(0x2f2)](kM);
      (kO || ((kO = new Map()), this[oM(0x1812)][oM(0xa01)](kM, kO)),
        kO[oM(0xa01)](kN["id"], kN),
        this[oM(0xc45)](kM));
    }
    [lI(0x14bc)](kM, kN) {
      const oN = lI;
      let kO = this[oN(0x1812)][oN(0x2f2)](kM);
      if (!kO) return;
      let kQ = kO[oN(0x2f2)](kN);
      kQ &&
        (kO["delete"](kN),
        this[oN(0x458)](kM, kQ[oN(0x18ac)], !0x0),
        this[
          "updatePermissions"
        ](kM));
    }
    [lI(0x458)](kM, kN, kO) {
      if (!kN["length"]) return;
      let { inputPermissions: kQ } = kM;
      for (let kR of kN)
        kQ[
          "setPermissionCategory"
        ](kR, kO);
    }
    [lI(0xc45)](kM) {
      const oO = lI;
      let kN = this[oO(0x1812)][oO(0x2f2)](kM);
      if (!kN) return;
      let kO = [...kN["values"]()];
      for (let { permissionCategories: kQ } of kO)
        this[oO(0x458)](kM, kQ, !0x1);
    }
  },
  cb = new c9(),
  cc = class {
    ["earlyAccessType"] =
      lI(0xaa5);
    ["isEarlyAccessEnabled"] =
      !0x1;
    ["worldLocked"] = !0x1;
    [lI(0x18d1)];
    get ["isExpired"]() {
      const oP = lI;
      return this[oP(0x18d1)]
        ? Date["now"]() >= this[oP(0x18d1)][oP(0x1580)]()
        : !0x1;
    }
    [lI(0xbd2)](kM) {
      const oQ = lI;
      if (!this[oQ(0xba2)] || !this[oQ(0xcb8)]) return;
      let { isExpired: kN } = this;
      if (
        (this[oQ(0x1094)](kM["redeem"]) ||
          this[oQ(0x158e)] === oQ(0xedb)) &&
        !kN
      ) {
        this[oQ(0xcb8)] = !0x1;
        return;
      }
      let { player: kO } = kM,
        kQ = () => {
          const oR = oQ;
          let kS = new c8();
          (kS["title"](oR(0x7c6)),
            kS[oR(0x927)](
              kN
                ? oR(0x142d) +
                    (this[oR(0x18d1)]
                      ? " (" + this[oR(0x18d1)][oR(0x1231)]() + ")"
                      : "") +
                    ". Procure uma nova ou aguarde o lan\u00e7amento oficial."
                : "Voc\u00ea est\u00e1 jogando uma vers\u00e3o de acesso antecipado. Para continuar, insira seu c\u00f3digo (sem aspas). O mundo ser\u00e1 liberado ap\u00f3s o resgate e voc\u00ea, junto com os demais, poder\u00e1 jogar.",
            ),
            kN ||
              kS["textField"](
                oR(0x11f5),
                oR(0x18f1),
              ),
            kS[oR(0xda4)](kO)["then"](({ formValues: kT }) => {
              const oS = oR;
              if (kT) {
                let kV = kT[0x1];
                if (typeof kV == oS(0xc85)) {
                  let kW = kV[oS(0xc74)](" ", "");
                  kM[oS(0xdf6)][oS(0x644)](kW);
                }
              }
              this[oS(0x1094)](kM[oS(0xdf6)]) || c6[oS(0xbc4)](() => kQ(), 0xa);
            }));
        };
      kQ();
      let kR = kM["runInterval"](() => {
        const oT = oQ;
        let { camera: kS, onScreenDisplay: kT } = kO;
        (kT[oT(0x9c8)](),
          cb[
            "blockInputPermission"
          ](kM[oT(0x193c)], {
            "id": oT(0x4ac),
            "permissionCategories":
              [c5[oT(0xe92)], c5[oT(0x600)]],
          }),
          kS[oT(0x1539)]({
            "fadeColor": {
              "blue": 0x0,
              "green": 0x0,
              "red": 0x0,
            },
            "fadeTime": {
              "fadeInTime": 0x1,
              "fadeOutTime": 0x1,
              "holdTime": 0x1,
            },
          }),
          (this[oT(0x1094)](kM[oT(0xdf6)]) || !this[oT(0xcb8)]) &&
            (kM[oT(0x468)](kR),
            cb[
              "unblockInputPermission"
            ](kM[oT(0x193c)], oT(0x4ac)),
            kT[oT(0x18e)](),
            (this[oT(0xcb8)] = !0x1)));
      }, 0x14);
    }
    [lI(0x801)](kM, kN) {
      const oU = lI;
      if (
        ((this[oU(0x158e)] = kM),
        (this[oU(0xba2)] = !0x0),
        (this[oU(0xcb8)] = !0x0),
        (this["expirationDate"] = kN),
        kN)
      ) {
        let kO =
          Math[oU(0x1498)](
            Math["max"](
              (kN[oU(0x1580)]() - Date["now"]()) / 0x32,
              0x0,
            ),
          ) + 0x14;
        c6["runTimeout"](() => {
          const oV = oU;
          this[oV(0xcb8)] = !0x0;
          for (let kQ of c7[oV(0x11b2)]()) {
            let kR = gk(kQ);
            this[oV(0xbd2)](kR);
          }
        }, kO);
      }
    }
    [lI(0x1094)](kM) {
      const oW = lI;
      return kM[oW(0x12e4)](oW(0x2e5));
    }
  },
  cf = new cc();
import { ItemStack as cg } from "@minecraft/server";
function ch(kM) {
  const oX = lI;
  let kN = oX(0xf61);
  kM = kM[oX(0xc74)](/=+$/, "");
  let kO = "",
    kQ = 0x0,
    kR = 0x0;
  for (let kS of kM) {
    let kT = kN[oX(0x11c6)](kS);
    kT !== -0x1 &&
      ((kQ = (kQ << 0x6) | kT),
      (kR += 0x6),
      kR >= 0x8 && ((kR -= 0x8), (kO += String[oX(0xaea)]((kQ >> kR) & 0xff))));
  }
  return kO;
}
var cj = class {
    constructor(kM) {
      const oY = lI;
      ((this[oY(0x110a)] = kM),
        (this[oY(0xe05)] = kM[oY(0x8e5)][oY(0x2f2)](oY(0x596)) || []));
    }
    ["claimedCodes"];
    [lI(0x675)](kM) {
      const oZ = lI;
      let kN = ck["get"](kM);
      kN &&
        (this[oZ(0x110a)][
          "updateNameTag"
        ](),
        kN["onActivate"](this[oZ(0x110a)]),
        this[oZ(0xe05)][oZ(0xfef)](kM),
        this[oZ(0x1735)]());
    }
    ["hasCode"](kM) {
      const p0 = lI;
      return this[p0(0xe05)][p0(0x608)](kM);
    }
    ["redeemCode"](kM) {
      const p1 = lI;
      let kN = this["validateCode"](kM),
        kO = kN[p1(0xf50)];
      kN["valid"] &&
        (this[p1(0x110a)][p1(0x193c)][p1(0xd77)]({
          "translate": p1(0x571) + kN[p1(0x710)],
        }),
        this[p1(0x675)](kO));
    }
    [lI(0x1735)]() {
      const p2 = lI;
      this["dbePlayer"][
        "serverData"
      ][p2(0xa01)]("claimed_codes", [
        ...this[p2(0xe05)],
      ]);
    }
    [lI(0x1276)](kM) {
      const p3 = lI;
      let kN = this[p3(0x71d)](kM),
        kO;
      try {
        kO = ch(kN);
      } catch (kV) {
        return (
          console["warn"](kV),
          {
            "valid": !0x1,
            "reason": "Invalid",
          }
        );
      }
      let [kQ, kR, kS] = kO["split"]("|"),
        kT = parseInt(kS);
      return kQ !== this[p3(0x110a)][p3(0x193c)]["name"]
        ? {
            "valid": !0x1,
            "reason": p3(0x1688),
            "rewardId": kR,
          }
        : this[p3(0xe05)][p3(0x608)](kR)
          ? {
              "valid": !0x1,
              "reason": p3(0x80a),
              "rewardId": kR,
            }
          : Date[p3(0x18d5)]() > kT
            ? {
                "valid": !0x1,
                "reason": p3(0x961),
                "rewardId": kR,
              }
            : {
                "valid": !0x0,
                "reason": p3(0x14b3),
                "rewardId": kR,
              };
    }
    [lI(0x71d)](kM) {
      const p4 = lI;
      let kN = kM[p4(0x450)](""),
        kO = kN[p4(0x6e9)];
      for (let kQ = 0x1; kQ < kO; kQ++) {
        let kR = (kQ * 0x1f) % kO;
        [kN[kQ], kN[kR]] = [kN[kR], kN[kQ]];
      }
      return kN["join"]("");
    }
  },
  ck = class {
    static ["codes"] = new Map();
    static [lI(0x8e8)](kM) {
      const p5 = lI;
      this["codes"][p5(0xa01)](kM[p5(0x30e)], kM);
    }
    static ["get"](kM) {
      const p6 = lI;
      return this[p6(0x107e)]["get"](kM);
    }
    static ["has"](kM) {
      const p7 = lI;
      return this[p7(0x107e)]["has"](kM);
    }
    static [lI(0x10a3)]() {
      const p8 = lI;
      this[p8(0x107e)]["clear"]();
    }
    static [lI(0xee6)]() {
      const p9 = lI;
      return Array[p9(0x4b6)](this[p9(0x107e)][p9(0x4f0)]());
    }
  };
function cm(kM, kN, kO) {
  const pb = lI;
  let kQ =
      kM["serverData"]["get"](
        pb(0x367),
      ) ?? {},
    kR = new Set(kQ[kN] ?? []),
    kS = kM[pb(0x193c)][pb(0x15cf)](pb(0x1b9))?.[pb(0x733)];
  if (!kS) return;
  let { dimension: kT, location: kV } = kM["player"],
    kW = [];
  for (let [kY, kZ] of Object[pb(0x1626)](kO)) {
    if (kR[pb(0x184f)](kY)) continue;
    let l0 = new cg(kY, kZ);
    ((l0["keepOnDeath"] = !0x0),
      l0["setLore"]([
        {
          "translate": pb(0xace),
          "with": [kM[pb(0x193c)][pb(0x6c0)]],
        },
      ]),
      kW[pb(0xfef)](kY),
      kS[pb(0xd29)]
        ? kS["addItem"](l0)
        : kT[pb(0xb14)](l0, kV));
  }
  kW["length"] > 0x0 &&
    ((kQ[kN] = [...kR, ...kW]),
    kM[pb(0x8e5)][pb(0xa01)](
      "claimed_items",
      kQ,
    ));
}
import { EntityTypes as cp } from "@minecraft/server";
import { system as cq } from "@minecraft/server";
var cu = class {
    ["check"](kM, kN) {
      const pc = lI;
      let {
        alignment: kO,
        completedQuests: kQ,
        hasQuests: kR,
        master: kS,
        masteries: kT,
        modifiers: kV,
        notRaces: kW,
        notSkills: kY,
        notTags: kZ,
        skills: l0,
        race: l1,
        tags: l2,
        timeOfDay: l4,
        transformation: l5,
        zLevel: l6,
      } = kM;
      if (kO) {
        let l7 =
          kN[pc(0x1007)]["getAlignment"]();
        if (!(Array[pc(0x24f)](kO) ? kO : [kO])[pc(0x608)](l7)) return !0x1;
      }
      if (kQ && kN instanceof gj) {
        let l8 = kN["quests"][pc(0x5fb)]();
        if (!kQ["every"]((l9) => l8[pc(0x608)](l9))) return !0x1;
      }
      if (kR && kN instanceof gj) {
        let { quests: l9 } = kN;
        if (!kR[pc(0xd03)]((lb) => l9["hasQuest"](lb)))
          return !0x1;
      }
      if (kS && kN instanceof gj) {
        let lb = kN[pc(0x770)][pc(0x979)](kS[pc(0x126c)]);
        if (lb) {
          let lc = lb[pc(0x7f9)]();
          if (kS[pc(0xe6a)] > lc) return !0x1;
        } else return !0x1;
      }
      if (kV) {
        for (let lf of kV)
          if (
            !kN["attributes"][pc(0x10f4)][
              pc(0x515)
            ](lf)
          )
            return !0x1;
      }
      if (kW) {
        let lg = kN["race"]?.["id"];
        if (lg === void 0x0 || kW[pc(0x608)](lg)) return !0x1;
      }
      if (kZ && kN instanceof gj) {
        for (let lh of kZ)
          if (kN["player"][pc(0x1435)](lh)) return !0x1;
      }
      if (l1) {
        let lj = kN[pc(0x12ae)]?.["id"];
        if (
          lj === void 0x0 ||
          !(Array[pc(0x24f)](l1) ? l1 : [l1])[pc(0x608)](lj)
        )
          return !0x1;
      }
      if (l2 && kN instanceof gj) {
        for (let lk of l2) if (!kN[pc(0x193c)][pc(0x1435)](lk)) return !0x1;
      }
      if (l4) {
        let lm = b5[pc(0x1641)](),
          lp = lm === "Night" || lm === pc(0x1595),
          lq = lm === pc(0x9d3) || lm === pc(0xcc9);
        if (
          !(
            kN["entity"][pc(0x102a)]["id"] === pc(0x453)
          ) ||
          (l4 === pc(0x101c) && !lp) ||
          (l4 === pc(0xfee) && !lq)
        )
          return !0x1;
      }
      if (l5) {
        let { transformations: lu } = kN;
        if (
          !(Array[pc(0x24f)](l5) ? l5 : [l5])["every"]((lv) =>
            lu[pc(0x11e9)](lv),
          )
        )
          return !0x1;
      }
      return !(
        (l6 && kN instanceof gj && kN[pc(0x9a0)][pc(0x730)] < l6) ||
        !this["hasMasteries"](kN, kT) ||
        !this[pc(0x4f5)](kN, l0) ||
        !this["notSkills"](kN, kY)
      );
    }
    [lI(0x527)](kM, kN) {
      const pf = lI;
      if (!kN) return !0x0;
      for (let kO of kN) {
        let kQ = Object[pf(0x110e)](kO)[0x0],
          kR = kO[kQ],
          kS = kM[pf(0xb70)][pf(0xac1)](kQ);
        if (!kS) return !0x1;
        let { masteryPercent: kT } = kS;
        if (kT < kR[pf(0x1f5)] || kT > kR[pf(0xdb2)]) return !0x1;
      }
      return !0x0;
    }
    [lI(0x4f5)](kM, kN) {
      const pg = lI;
      if (!kN) return !0x0;
      for (let kO of kN)
        if (typeof kO == pg(0xc85)) {
          if (
            !kM["skills"]["hasSkill"](
              kO,
            )
          )
            return !0x1;
        } else {
          let kQ = Object[pg(0x110e)](kO)[0x0],
            kR = kO[kQ],
            kS = kM[pg(0x15e7)][pg(0x143f)](kQ);
          if (!kS) return !0x1;
          let { level: kT } = kS;
          if (kT < kR["min"] || kT > kR["max"]) return !0x1;
        }
      return !0x0;
    }
    [lI(0x11ce)](kM, kN) {
      const ph = lI;
      if (!kN) return !0x0;
      for (let kO of kN)
        if (typeof kO == ph(0xc85)) {
          if (kM[ph(0x15e7)][ph(0x6fa)](kO)) return !0x1;
        } else {
          let kQ = Object[ph(0x110e)](kO)[0x0],
            kR = kO[kQ],
            kS = kM[ph(0x15e7)]["getSkill"](kQ);
          if (!kS) continue;
          let { level: kT } = kS;
          if (kT >= kR[ph(0x1f5)] || kT <= kR[ph(0xdb2)]) return !0x1;
        }
      return !0x0;
    }
  },
  cv = new cu(),
  cw = class {
    constructor(kM) {
      const pj = lI;
      this[pj(0x1212)] = kM;
    }
    get ["amount"]() {
      const pk = lI;
      return Math[pk(0x1498)](this[pk(0x1212)][pk(0x17f9)] ?? 0x1);
    }
    get [lI(0x86b)]() {
      const pm = lI;
      return this[pm(0x1212)][pm(0x86b)] ?? pm(0xa7f);
    }
    [lI(0x561)]() {
      return { "rawtext": void 0x0 };
    }
    [lI(0x17f4)]() {}
    [lI(0xeec)](kM) {}
    [lI(0x1782)](kM) {
      const pp = lI;
      this[pp(0x1212)][pp(0x17f9)] = kM;
    }
  },
  cx = class {
    static [lI(0xda8)] = new Map();
    static [lI(0x2f2)](kM) {
      const pq = lI;
      return this[pq(0xda8)][pq(0x2f2)](kM);
    }
    static [lI(0x8e8)](kM, kN) {
      const pu = lI;
      this[pu(0xda8)][pu(0xa01)](kM, kN);
    }
  },
  cy = {
    "Challenge": lI(0x418),
    "Main": lI(0x476),
    "Mentor": lI(0xb9d),
    "Side": lI(0x174),
  },
  cz = class {
    [lI(0x1801)] = {
      "challenge": [],
      "main": [],
      "mentor": [],
      "side": [],
    };
    [lI(0x186a)](kM) {
      const pv = lI;
      this[pv(0x1801)][kM[pv(0x180e)]][pv(0xfef)](kM);
    }
    [lI(0xf47)](kM) {
      const pw = lI;
      let kN = this[pw(0x1801)][pw(0x476)],
        kO =
          (kN["findIndex"](
            (kQ) => kQ["id"] === kM,
          ) +
            0x1) %
          kN[pw(0x6e9)];
      return kN[kO];
    }
    [lI(0x182c)](kM) {
      const px = lI;
      for (let kN in this["questsData"]) {
        let kO = this[px(0x1801)][kN][px(0x485)]((kQ) => kQ["id"] === kM);
        if (kO) return kO;
      }
    }
    [lI(0x4c3)](kM, kN) {
      const py = lI;
      let kO = this["questsData"][kN];
      if (!kO || kM < 0x0 || kM >= kO[py(0x6e9)]) throw new Error(py(0x143b));
      return kO[kM];
    }
    [lI(0x258)]() {
      const pz = lI;
      let kM = [];
      for (let kN in this["questsData"])
        kM["push"](...this[pz(0x1801)][kN]);
      return kM;
    }
  },
  cA = new cz();
import {
  DimensionTypes as cB,
  system as cC,
  world as cD,
} from "@minecraft/server";
import {
  GameMode as cE,
  Player as cF,
  PlayerPermissionLevel as cG,
  system as cH,
  world as cI,
} from "@minecraft/server";
var cJ = 0x20,
  cK = class {
    constructor(kM, kN) {
      const pA = lI;
      ((this[pA(0x9d5)] = kM), (this[pA(0x7a3)] = kN));
    }
    get [lI(0x45e)]() {
      const pB = lI;
      return this[pB(0x7a3)]["allowPvP"] ?? !0x0;
    }
    get [lI(0x77d)]() {
      const pC = lI;
      return this[pC(0x7a3)][pC(0x77d)] ?? !0x0;
    }
    get [lI(0x803)]() {
      const pD = lI;
      return this[pD(0x7a3)][pD(0x803)] ?? !0x1;
    }
    get [lI(0x102a)]() {
      const pE = lI;
      return this[
        "dimensionRegionManager"
      ][pE(0x102a)];
    }
    get [lI(0x638)]() {
      const pF = lI;
      return new l(
        (this["pos1"]["x"] + this[pF(0x58f)]["x"]) / 0x2,
        (this[pF(0x413)]["y"] + this[pF(0x58f)]["y"]) / 0x2,
        (this[pF(0x413)]["z"] + this["pos2"]["z"]) / 0x2,
      );
    }
    get ["density"]() {
      const pG = lI;
      return this[pG(0x7a3)]["density"] ?? 0x0;
    }
    get ["id"]() {
      const pH = lI;
      return this[pH(0x7a3)]["id"];
    }
    get [lI(0x7f3)]() {
      const pI = lI;
      return this[pI(0x7a3)][pI(0x7f3)] || [];
    }
    get ["ownerId"]() {
      const pJ = lI;
      return this[pJ(0x7a3)][pJ(0x1818)];
    }
    get ["pos1"]() {
      const pK = lI;
      return this["options"][pK(0x413)];
    }
    get [lI(0x58f)]() {
      const pL = lI;
      return this[pL(0x7a3)]["pos2"];
    }
    get [lI(0x130e)]() {
      const pM = lI;
      return this[pM(0x7a3)][pM(0x130e)] ?? 0x0;
    }
    get ["spawnPoint"]() {
      const pN = lI;
      return (
        this[pN(0x7a3)][
          "spawnLocation"
        ] || this[pN(0x638)]
      );
    }
    [lI(0x909)](kM) {
      const pO = lI;
      return this[pO(0x7a3)][pO(0x1818)]
        ? !0x1
        : ((this[pO(0x7a3)][pO(0x1818)] = kM["id"]),
          this[pO(0x9d5)]["save"](),
          !0x0);
    }
    [lI(0x1209)](kM) {
      const pP = lI;
      return ["x", "y", "z"][pP(0xd03)]((kN) => {
        const pQ = pP;
        let kO = Math[pQ(0x1498)](kM[kN]),
          kQ = Math["min"](
            this[pQ(0x413)][kN],
            this["pos2"][kN],
          ),
          kR = Math[pQ(0xdb2)](this[pQ(0x413)][kN], this[pQ(0x58f)][kN]);
        return kO >= kQ && kO <= kR;
      });
    }
    ["setSpawnPoint"](kM) {
      const pR = lI;
      ((this[pR(0x7a3)][pR(0x1d0)] = kM),
        this[pR(0x9d5)]["save"]());
    }
    [lI(0x8d7)](kM) {
      cH["run"](async () => {
        const pS = d;
        this[pS(0xf5b)] &&
          (kM instanceof cF && (await gk(kM)[pS(0xd9c)]()?.[pS(0xe9d)]()),
          kM[pS(0x1543)](this["spawnPoint"], {
            "dimension": this[pS(0x102a)],
          }));
      });
    }
  },
  cL = class lw {
    constructor(kM) {
      const pT = lI;
      ((this[pT(0x102a)] = kM), cH[pT(0xca7)](this[pT(0x1159)]()));
    }
    static [lI(0xfc8)] = new Map();
    ["regions"] = new Map();
    [lI(0x466)];
    [lI(0x1459)] = new Map();
    [lI(0x1866)] = new WeakMap();
    [lI(0x14af)] = !0x1;
    static [lI(0xee6)]() {
      const pU = lI;
      return [...this[pU(0xfc8)]["values"]()];
    }
    static [lI(0x16b8)](kM) {
      const pV = lI;
      return (
        this[pV(0xfc8)][pV(0x184f)](kM) ||
          this["instances"][pV(0xa01)](
            kM,
            new lw(kM),
          ),
        this[pV(0xfc8)]["get"](kM)
      );
    }
    [lI(0x1084)](kM, kN) {
      const pW = lI;
      let kO = this[pW(0x171b)](kN);
      return !kO || !kO[pW(0x803)]
        ? this[pW(0x14af)]
        : kO["ownerId"] === kM["id"] ||
            kO[pW(0x7f3)][pW(0x608)](kM["id"]) ||
            (kM[pW(0xad0)] === cG["Operator"] &&
              kM["getGameMode"]() ===
                cE[pW(0x18c0)]);
    }
    [lI(0x6ce)](kM) {
      const pX = lI;
      return this[pX(0x1424)][pX(0x2f2)](kM);
    }
    [lI(0xee6)]() {
      const pY = lI;
      return [...this[pY(0x1424)][pY(0x4f0)]()];
    }
    ["getChunkRegions"](kM) {
      const pZ = lI;
      let kN =
          Math["floor"](kM["x"] / cJ) +
          "." +
          Math[pZ(0x1498)](kM["z"] / cJ),
        kO = this[pZ(0x1459)][pZ(0x2f2)](kN);
      return this["globalRegion"]
        ? kO
          ? [...kO, this[pZ(0x466)]]
          : [this[pZ(0x466)]]
        : (kO ?? []);
    }
    [lI(0x171b)](kM) {
      const q0 = lI;
      return this[
        "getChunkRegions"
      ](kM)
        [q0(0xc5e)]((kN) => kN[q0(0x1209)](kM))
        ["sort"]((kN, kO) => kO[q0(0x130e)] - kN[q0(0x130e)])[0x0];
    }
    [lI(0xf68)](kM) {
      const q1 = lI;
      return this["regions"][q1(0x184f)](kM);
    }
    [lI(0xcb5)](kM) {
      const q2 = lI;
      return this[q2(0x171b)](kM)?.[q2(0x803)] ?? !this[q2(0x14af)];
    }
    [lI(0x94e)](kM) {
      const q3 = lI;
      return this[q3(0x171b)](kM)?.[q3(0x45e)] ?? !this[q3(0x14af)];
    }
    [lI(0x1596)](kM) {
      const q4 = lI;
      let kN = this[q4(0x1424)][q4(0x2f2)](kM);
      kN &&
        (this[q4(0x1424)][q4(0x474)](kM),
        this[q4(0xc12)](kN),
        this[q4(0x475)]());
    }
    [lI(0x475)]() {
      const q5 = lI;
      bB(cI, q5(0x1424))[q5(0xa01)](
        this["dimension"]["id"],
        this[q5(0xee6)]()[q5(0x186b)](({ options: kM }) => kM),
      );
    }
    async [lI(0x17c2)](kM) {
      const q6 = lI;
      for (; !this["regionsLoaded"]; )
        await cH["waitTicks"](0x1);
      this["hasRegion"](kM["id"]) &&
        this[q6(0x1596)](kM["id"]);
      let kN = new cK(this, kM);
      (this[q6(0x1424)]["set"](kN["id"], kN),
        cH[q6(0xca7)](this[q6(0x774)](kN)),
        bH[q6(0x1247)](q6(0x7fb), { "region": kN }),
        cH["run"](() => this[q6(0x475)]()));
    }
    ["updateEntityRegions"](
      kM,
    ) {
      const q7 = lI;
      let kN = k["floor"](kM[q7(0x430)]),
        kO = this[q7(0xe15)](kN),
        kQ = new Set(),
        kR = this[q7(0x1866)][q7(0x2f2)](kM);
      kR || ((kR = new Set()), this[q7(0x1866)]["set"](kM, kR));
      for (let kS of kO)
        kS["isInside"](kN) &&
          (kQ[q7(0x5bc)](kS),
          kR[q7(0x184f)](kS) || cH[q7(0x13f2)](() => this[q7(0x176a)](kS, kM)));
      for (let kT of kR)
        kQ[q7(0x184f)](kT) ||
          cH[q7(0x13f2)](() =>
            this[
              "removeEntityFromRegion"
            ](kT, kM),
          );
      this[q7(0x1866)][q7(0xa01)](kM, kQ);
    }
    [lI(0x176a)](kM, kN) {
      const q8 = lI;
      (bH["dispatch"](q8(0x360), {
        "entity": kN,
        "region": kM,
      }),
        kN instanceof cF &&
          !kM["allowPvP"] &&
          kN[q8(0xd77)]({
            "rawtext": [
              {
                "translate":
                  "message.safeRegion.join",
                "with": {
                  "rawtext": [
                    {
                      "translate":
                        q8(0xdc7) + kM["id"] + q8(0xe4f),
                    },
                  ],
                },
              },
            ],
          }));
    }
    *[lI(0x774)](kM) {
      const q9 = lI;
      let kN = Math[q9(0x1498)](
          Math[q9(0x1f5)](
            kM["pos1"]["x"],
            kM[q9(0x58f)]["x"],
          ) / cJ,
        ),
        kO = Math[q9(0x1498)](
          Math[q9(0xdb2)](kM[q9(0x413)]["x"], kM[q9(0x58f)]["x"]) / cJ,
        ),
        kQ = Math[q9(0x1498)](
          Math[q9(0x1f5)](kM[q9(0x413)]["z"], kM[q9(0x58f)]["z"]) / cJ,
        ),
        kR = Math["floor"](
          Math["max"](kM[q9(0x413)]["z"], kM[q9(0x58f)]["z"]) /
            cJ,
        );
      yield;
      for (let kS = kN; kS <= kO; kS++) {
        for (let kT = kQ; kT <= kR; kT++) {
          let kV = kS + "." + kT;
          (this[q9(0x1459)][q9(0x184f)](kV) ||
            this[q9(0x1459)][q9(0xa01)](kV, []),
            this[q9(0x1459)]["get"](kV)[q9(0xfef)](kM),
            yield);
        }
        yield;
      }
    }
    *[lI(0x1159)]() {
      const qb = lI;
      let kM = bB(cI, qb(0x1424))[qb(0x2f2)](this[qb(0x102a)]["id"]);
      if (Array[qb(0x24f)](kM))
        for (let kN of kM) {
          let kO = new cK(this, kN);
          (this["regions"][qb(0xa01)](kO["id"], kO),
            yield* this[qb(0x774)](kO));
        }
      for (let kQ of this[qb(0x1424)]["values"]())
        bH["dispatch"](qb(0x7fb), {
          "region": kQ,
        });
      this[qb(0x14af)] = !0x0;
    }
    [lI(0x1340)](kM, kN) {
      const qc = lI;
      (bH[qc(0x1247)](
        "entity_exit_region",
        { "entity": kN, "region": kM },
      ),
        kN instanceof cF &&
          !kM[qc(0x45e)] &&
          kN["sendMessage"]({
            "rawtext": [
              {
                "translate": qc(0x72a),
                "with": {
                  "rawtext": [
                    {
                      "translate":
                        qc(0xdc7) + kM["id"] + ".name",
                    },
                  ],
                },
              },
            ],
          }));
    }
    [lI(0xc12)](kM) {
      const qf = lI;
      let kN = Math["floor"](
          Math["min"](
            kM[qf(0x413)]["x"],
            kM["pos2"]["x"],
          ) / cJ,
        ),
        kO = Math[qf(0x1498)](
          Math[qf(0xdb2)](
            kM[qf(0x413)]["x"],
            kM["pos2"]["x"],
          ) / cJ,
        ),
        kQ = Math["floor"](
          Math[qf(0x1f5)](kM[qf(0x413)]["z"], kM[qf(0x58f)]["z"]) / cJ,
        ),
        kR = Math[qf(0x1498)](
          Math[qf(0xdb2)](
            kM["pos1"]["z"],
            kM[qf(0x58f)]["z"],
          ) / cJ,
        );
      for (let kS = kN; kS <= kO; kS++)
        for (let kT = kQ; kT <= kR; kT++) {
          let kV = kS + "." + kT,
            kW = this[qf(0x1459)][qf(0x2f2)](kV);
          kW &&
            this[qf(0x1459)][qf(0xa01)](
              kV,
              kW[qf(0xc5e)]((kY) => kY !== kM),
            );
        }
    }
  },
  cM = class {
    [lI(0x191d)] = new WeakMap();
    [lI(0x6a8)]() {
      const qg = lI;
      let kM = [];
      for (let kN of cL[qg(0xee6)]()) kM[qg(0xfef)](...kN[qg(0xee6)]());
      return kM;
    }
    [lI(0x11d0)](kM) {
      const qh = lI;
      let kN = this[qh(0x191d)][qh(0x2f2)](kM);
      (kN !== kM[qh(0x102a)] &&
        (kN && cN(kN)[qh(0x1d3)](kM),
        this[qh(0x191d)][qh(0xa01)](kM, kM[qh(0x102a)])),
        cN(kM["dimension"])[
          "updateEntityRegions"
        ](kM));
    }
  };
function cN(kM) {
  const qj = lI;
  let kN = cL[qj(0x16b8)](kM);
  if (kN instanceof cL) return kN;
  throw new Error(qj(0x3e8));
}
var cO = new cM();
import { system as cP } from "@minecraft/server";
var cQ = class {
    constructor(kM, kN, kO) {
      const qk = lI;
      ((this["objective"] = kM),
        (this[qk(0x2ec)] = kN),
        (this[qk(0x11ff)] = {
          "isCompleted":
            kO?.[qk(0xdde)] ?? !0x1,
          "value": kO?.["value"] ?? 0x0,
        }));
    }
    ["progress"];
    get [lI(0x186e)]() {
      return !0x0;
    }
    get [lI(0x1124)]() {
      return !0x0;
    }
    get ["currentProgress"]() {
      const qm = lI;
      return this[qm(0x11ff)][qm(0x168a)];
    }
    get ["id"]() {
      const qp = lI;
      return (
        this[qp(0x33c)][qp(0x356)]["id"] +
        "_" +
        this[qp(0x33c)]["index"] +
        "_" +
        (this[qp(0x1257)] + 0x1)
      );
    }
    get ["index"]() {
      const qq = lI;
      return this["objective"]
        [qq(0x18d4)]()
        [qq(0x11c6)](this[qq(0x2ec)]);
    }
    get ["isCompleted"]() {
      const qu = lI;
      return this[qu(0x11ff)]["isCompleted"];
    }
    get [lI(0x100c)]() {
      const qv = lI;
      return (
        this[qv(0x1229)] >=
        this["requiredProgress"]
      );
    }
    get ["requiredProgress"]() {
      return 0x1;
    }
    get [lI(0xa4b)]() {
      const qw = lI;
      return this[qw(0x2ec)][qw(0xa4b)] ?? {};
    }
    get ["type"]() {
      const qx = lI;
      return this[qx(0x2ec)][qx(0x180e)];
    }
    [lI(0x7db)]() {
      const qy = lI;
      this["isCompleted"] ||
        ((this[qy(0x11ff)]["isCompleted"] =
          !0x0),
        (this[qy(0x11ff)]["value"] = this[qy(0x1726)]),
        this[qy(0x33c)][qy(0x356)][qy(0xd20)][qy(0x37f)](),
        this[qy(0x48f)](),
        this["onComplete"](),
        cP[qy(0xbc4)](() =>
          this[qy(0x33c)][qy(0x356)][qy(0xd20)][qy(0x6b4)](),
        ));
    }
    [lI(0x22d)](kM) {
      const qz = lI;
      this[qz(0x424)](this[qz(0x1229)] + kM);
    }
    [lI(0x561)]() {
      return { "rawtext": void 0x0 };
    }
    ["getFormatedDescription"]() {
      const qA = lI;
      let kM = this[qA(0x561)]();
      if (!kM[qA(0x109c)]) return kM;
      let kN = this["objective"][qA(0x287)]();
      return {
        "rawtext": [
          this["getDescription"](),
          ...(this[qA(0x33c)][qA(0x12d2)]
            ? [
                { "text": " " },
                ...(aL[qA(0x743)](kN)[qA(0x109c)] ?? []),
              ]
            : []),
          ...(this[qA(0x1726)] > 0x1
            ? [
                { "text": " " },
                ...(this[
                  "getCounterText"
                ]()[qA(0x109c)] ?? []),
              ]
            : []),
        ],
      };
    }
    [lI(0x8af)]() {
      const qB = lI;
      return this[qB(0x11ff)];
    }
    [lI(0xb51)]() {
      return 0x1;
    }
    ["isValid"]() {
      return !0x0;
    }
    [lI(0x424)](kM) {
      const qC = lI;
      this[qC(0x1229)] !== kM &&
        ((this[qC(0x11ff)][qC(0x168a)] = Math[qC(0x1f5)](kM, this[qC(0x1726)])),
        this[qC(0x33c)][qC(0x356)][
          "questManager"
        ]["saveProgress"](),
        this[qC(0x186e)] && this[qC(0x100c)] && this[qC(0x7db)]());
    }
    [lI(0x14d4)]() {
      const qD = lI;
      this[qD(0x13ed)]();
    }
    [lI(0x48f)]() {
      const qE = lI;
      (this[qE(0xdde)] ||
        this["setProgress"](0x0),
        this[qE(0x916)]());
    }
    [lI(0x168)]() {}
    [lI(0x13ed)]() {}
    ["onStop"]() {}
    [lI(0x10ed)]() {}
    [lI(0x423)]() {
      const qF = lI;
      return {
        "rawtext": [
          {
            "text":
              this[qF(0x1726)] > 0x1
                ? "\u00a7u" +
                  this[
                    "currentProgress"
                  ] +
                  "/" +
                  this[qF(0x1726)] +
                  "\u00a7r"
                : "",
          },
        ],
      };
    }
  },
  cR = class {
    static [lI(0x1425)] = new Map();
    static [lI(0x2f2)](kM) {
      const qG = lI;
      return this["taskTypesMap"][
        qG(0x2f2)
      ](kM);
    }
    static [lI(0x8e8)](kM, kN) {
      const qH = lI;
      this[qH(0x1425)]["set"](kM, kN);
    }
  },
  cS = (kM, kN) => {
    const qI = lI;
    let kO =
      aL[
        "convertTimeToRawText"
      ](kN);
    kM[qI(0xd77)]({
      "translate": qI(0x621),
      "with": { "rawtext": [{ ...kO }] },
    });
  },
  cT = class {
    constructor(kM, kN, kO) {
      const qJ = lI;
      ((this[qJ(0x356)] = kM),
        (this["objectiveData"] = kN),
        ((this[qJ(0x11ff)] = {
          "isCompleted":
            kO?.[qJ(0xdde)] ?? !0x1,
          "isStarted":
            kO?.["isStarted"] ?? !0x1,
          "tasks": kO?.[qJ(0x15ba)] ?? [],
        }),
        this[qJ(0x117c)]()));
    }
    [lI(0x15ba)] = new Set();
    ["progress"];
    get [lI(0x1936)]() {
      const qK = lI;
      return (
        this["objectiveData"][
          qK(0x1936)
        ] ?? !0x0
      );
    }
    get [lI(0x1124)]() {
      const qL = lI;
      return this[qL(0x35c)]()["every"](
        ({ canStart: kM }) => kM,
      );
    }
    get [lI(0x12d2)]() {
      const qM = lI;
      return this[qM(0x1695)][qM(0x12d2)];
    }
    get ["id"]() {
      const qN = lI;
      return (
        this["quest"]["id"] +
        qN(0x727) +
        (this[qN(0x1257)] + 0x1)
      );
    }
    get [lI(0x1257)]() {
      const qO = lI;
      return this[qO(0x356)][qO(0x1337)]()[qO(0x11c6)](this[qO(0x1695)]);
    }
    get [lI(0x2b5)]() {
      const qP = lI;
      return this[qP(0x1695)][qP(0x2b5)] ?? !0x0;
    }
    get [lI(0xdde)]() {
      const qQ = lI;
      return this[qQ(0x11ff)][qQ(0xdde)];
    }
    get [lI(0x100c)]() {
      const qR = lI;
      return this[qR(0x35c)]()[qR(0xd03)](({ isCompleted: kM }) => kM);
    }
    get [lI(0x387)]() {
      const qS = lI;
      return this["progress"][qS(0x387)];
    }
    get [lI(0xe50)]() {
      return (
        this["objectiveData"][
          "pausable"
        ] ?? !0x0
      );
    }
    get [lI(0xa4b)]() {
      const qT = lI;
      return this[qT(0x1695)][qT(0xa4b)] ?? {};
    }
    get [lI(0xac3)]() {
      const qU = lI;
      return this[qU(0x1695)][qU(0xac3)] ?? 0x249f0;
    }
    get [lI(0x13ae)]() {
      const qV = lI;
      return this[qV(0x1695)][
        "teleportOnFinish"
      ];
    }
    get [lI(0x698)]() {
      const qW = lI;
      return this[qW(0x1695)][qW(0x19c)];
    }
    [lI(0x15ef)]() {
      const qX = lI;
      ((this[qX(0x11ff)][qX(0xdde)] = !0x0),
        this["quest"][qX(0xd20)][
          "saveProgress"
        ](),
        this[qX(0x56f)](),
        this[qX(0xa75)]());
    }
    [lI(0xb18)]() {
      const qY = lI;
      (this["quest"]["stopQuest"](),
        this[qY(0x356)]["dbePlayer"][qY(0x193c)][
          "sendMessage"
        ]({
          "translate": qY(0xd0b),
          "with": {
            "rawtext": [
              {
                "translate":
                  this[qY(0x356)][qY(0x415)],
              },
            ],
          },
        }));
    }
    [lI(0x18d4)]() {
      const qZ = lI;
      return this[qZ(0x1695)][qZ(0x15ba)];
    }
    [lI(0xe35)]() {
      const r0 = lI;
      let kM = this["getTasks"](),
        kN = [];
      if (kM[r0(0x6e9)] === 0x1) return kM[0x0][r0(0xe35)]();
      for (let kO of kM) {
        let kQ = kO[r0(0xe35)]()["rawtext"];
        kQ &&
          kN[r0(0xfef)]({
            "rawtext": [
              { "text": r0(0x272) },
              ...kQ,
              ...(kO["isCompleted"]
                ? [
                    { "text": r0(0x119b) },
                    { "translate": r0(0x8c4) },
                    { "text": "\u00a7r" },
                  ]
                : []),
            ],
          });
      }
      return { "rawtext": kN[r0(0x6e9)] ? kN : void 0x0 };
    }
    [lI(0x287)]() {
      const r1 = lI;
      return this[r1(0x12d2)]
        ? (this[r1(0x356)][r1(0x110a)][r1(0x2d8)]
            ["getCooldown"](this["id"])
            ?.[r1(0x287)]() ?? this["duration"])
        : this["restartCooldown"];
    }
    [lI(0x8af)]() {
      const r2 = lI;
      return {
        ...this["progress"],
        "tasks": this[r2(0x35c)]()[r2(0x186b)]((kM) =>
          kM[r2(0x8af)](),
        ),
      };
    }
    ["getTasks"]() {
      const r3 = lI;
      return [...this[r3(0x15ba)][r3(0x4f0)]()];
    }
    [lI(0x922)]() {
      const r4 = lI;
      return this[r4(0x12d2)] ? this[r4(0x287)]() <= 0x0 : !0x1;
    }
    ["restart"]() {
      const r5 = lI;
      if (this["isRestartable"]) {
        let { cooldowns: kM, player: kN } = this[r5(0x356)][r5(0x110a)],
          kO = kM["getCooldown"](
            this["id"],
          );
        if (kO && !kO["isExpired"]()) {
          cS(kN, kO[r5(0x287)]());
          return;
        }
        (this[r5(0x56f)](),
          this["startObjective"]());
      }
    }
    async [lI(0x812)]() {
      const r6 = lI;
      this[r6(0x1124)] &&
        ((this[r6(0x11ff)][r6(0x387)] = !0x0),
        this["quest"][
          "questManager"
        ][r6(0x37f)](),
        this[r6(0x698)] &&
          (this[r6(0x8d7)](this[r6(0x698)]), await cC[r6(0xc8e)](0x64)),
        this["quest"][r6(0x110a)][
          "cooldowns"
        ][r6(0x1602)](
          this["id"],
          this[r6(0x12d2)] ??
            this[
              "restartCooldown"
            ],
        ),
        this[r6(0x35c)]()[r6(0xcde)]((kM) =>
          kM["startTask"](),
        ));
    }
    ["stopObjective"]() {
      const r7 = lI;
      ((this[r7(0x11ff)][r7(0x387)] = !0x1),
        this[r7(0x356)][r7(0xd20)][r7(0x37f)](),
        this["quest"][r7(0x110a)][r7(0x2d8)][
          "clearCooldown"
        ](this["id"]),
        this[r7(0x35c)]()[r7(0xcde)]((kM) => kM[r7(0x48f)]()));
    }
    [lI(0x10ed)]() {
      const r8 = lI;
      if (
        (this[r8(0x35c)]()[r8(0xcde)]((kM) => kM[r8(0x10ed)]()),
        this[r8(0x922)]())
      ) {
        this[r8(0xb18)]();
        return;
      }
      this[r8(0x100c)] && this[r8(0x15ef)]();
    }
    async [lI(0xa75)]() {
      const r9 = lI;
      if (this[r9(0x356)]["ordered"]) {
        let kM = this[r9(0x356)][r9(0x783)]();
        (this[r9(0x13ae)] &&
          (this[r9(0x8d7)](this[r9(0x13ae)]), await cC[r9(0xc8e)](0x64)),
          kM &&
            (kM["autoStart"]
              ? kM[r9(0x812)]()
              : this["quest"][
                  "stopQuest"
                ](),
            cC["run"](() => {
              const rb = r9;
              let { player: kN } =
                this[rb(0x356)]["dbePlayer"];
              (kN[rb(0x16c)](rb(0x17da)),
                kN[rb(0xd77)]({
                  "translate":
                    "message.quest.objectiveUpdated",
                  "with": {
                    "rawtext": [
                      {
                        "translate":
                          this[rb(0x356)]["title"],
                      },
                    ],
                  },
                }));
            })));
      }
    }
    ["loadTasks"]() {
      const rc = lI;
      for (
        let kM = 0x0;
        kM < this[rc(0x1695)][rc(0x15ba)]["length"];
        kM++
      ) {
        let kN = this[rc(0x1695)][rc(0x15ba)][kM],
          kO = cR[rc(0x2f2)](kN[rc(0x180e)]);
        if (kO) {
          let kQ = this[rc(0x11ff)][rc(0x15ba)][kM],
            kR = new kO(this, kN, kQ);
          if (
            !cv[rc(0x4c7)](
              kR[rc(0xa4b)],
              this["quest"][
                "dbePlayer"
              ],
            ) ||
            !kR["isValid"]()
          )
            continue;
          this[rc(0x15ba)][rc(0x5bc)](kR);
        }
      }
    }
    ["teleportToRegion"](kM) {
      const rf = lI;
      for (let kN of cB["getAll"]()) {
        let kO = cD[rf(0x41e)](kN[rf(0x1350)]),
          kQ = cN(kO)[rf(0x6ce)](kM);
        if (kQ) {
          kQ[rf(0x8d7)](this["quest"][rf(0x110a)][rf(0x193c)]);
          break;
        }
      }
    }
  };
import { CONFIG as cU } from "./config/config.js";
import {
  DimensionTypes as cV,
  Player as cW,
  system as cX,
  world as cY,
} from "@minecraft/server";
import { CONFIG as cZ } from "./config/config.js";
import { entity_data as d0 } from "./data/entities_data.js";
import { ki_colors_data as d1 } from "./data/ki_colors_data.js";
import {
  EntityTypes as d2,
  EquipmentSlot as d3,
  InputPermissionCategory as d4,
  Player as d5,
  system as d6,
} from "@minecraft/server";
import { Player as d7 } from "@minecraft/server";
function d8(kM) {
  const rg = lI;
  return kM[rg(0x1350)][rg(0xea6)](rg(0x1554)) || kM instanceof d7;
}
function d9(kM, kN, kO = "8") {
  const rh = lI;
  return {
    "rawtext": [
      { "text": "\u00a7" + kO + "(" + kM + " " },
      {
        "translate":
          kN === rh(0x8b0)
            ? rh(0x8b0)
            : "trainingPoints.abbreviation",
      },
      { "text": ")\u00a7r" },
    ],
  };
}
import {
  EntityDamageCause as db,
  Player as dc,
  system as df,
  world as dg,
} from "@minecraft/server";
var dh = class {
    [lI(0x10dc)] = [
      lI(0x58e),
      lI(0x14b8),
      "minecraft:flowing_water",
      "minecraft:lava",
      lI(0xbcf),
    ];
    [lI(0x802)] = [
      lI(0x9a8),
      "not_feature_replaceable",
    ];
    [lI(0x4c4)](kM, kN, kO, kQ) {
      const rj = lI;
      let kR = this[rj(0x1474)](kM, kN, kO * 0x4),
        kS = cN(kM)[rj(0xcb5)](kN);
      (kM["playSound"](
        kQ?.[rj(0x1117)] || rj(0xada),
        kN,
        { "volume": kO * 0x4 },
      ),
        dg[rj(0x1364)]["mobGriefing"] &&
          !kS &&
          kQ?.["breaksBlocks"] &&
          this[
            "createSphericalHole"
          ](kM, kN, kO, kQ?.[rj(0xc61)]));
      for (let { distance: kT, entity: kV } of kR) {
        let kW = kV[rj(0x15cf)](
          "minecraft:type_family",
        );
        if (kW ? !kW[rj(0x159c)](rj(0xfaa)) : !0x0) {
          let kY = Math[rj(0xdb2)](0x0, 0x1 - kT / kO) * 0xa,
            kZ = k[rj(0xcdb)](k[rj(0xb0b)](kV[rj(0x430)], kN));
          try {
            kV["applyKnockback"](
              { "x": kZ["x"] * kY, "z": kZ["z"] * kY },
              0x0,
            );
          } catch {}
        }
        if (kV instanceof dc) {
          let l0 = Math[rj(0x1f5)](0.025 * kO, 0.5);
          aM[rj(0xaba)](kV, l0, l0, !0x0);
        }
        kV !== kQ?.[rj(0xe22)] &&
          (kQ?.[rj(0x10e3)]?.[rj(0x608)](kV) ||
            (kT <= kO &&
              kQ?.[rj(0x11e1)] &&
              kV[rj(0xf7e)](kQ?.["damage"], {
                "cause": db[rj(0x18f4)],
                "damagingEntity":
                  kQ?.[rj(0xe22)],
              })));
      }
    }
    async [lI(0x1278)](kM, kN, kO, kQ = 0x1) {
      const rk = lI;
      let kR = kO * kO,
        kS = 0x0;
      for (let kT = -kO; kT <= kO; kT++) {
        let kV = kT * kT;
        for (let kW = -kO; kW <= kO; kW++) {
          let kY = kW * kW;
          for (let kZ = -kO; kZ <= kO; kZ++) {
            let l0 = kZ * kZ;
            if (!(kY + kV + l0 > kR))
              try {
                let l1 = new l(
                    kN["x"] + kW,
                    kN["y"] + kT,
                    kN["z"] + kZ,
                  ),
                  l2 = kM[rk(0xd31)](l1);
                l2 && (this[rk(0x18a7)](l2), kS++);
              } catch {}
          }
        }
        await df[rk(0xc8e)](kQ);
      }
    }
    ["getEntitiesInRadius"](
      kM,
      kN,
      kO,
    ) {
      const rm = lI;
      let kQ = [],
        kR = kM[rm(0x400)]({
          "location": kN,
          "maxDistance": kO,
        });
      for (let kS of kR)
        kQ[rm(0xfef)]({
          "entity": kS,
          "distance": k[
            "distance"
          ](kN, kS["location"]),
        });
      return kQ;
    }
    [lI(0x18a7)](kM) {
      const rp = lI;
      kM &&
        (kM[rp(0x1412)]()["some"]((kN) =>
          this[rp(0x802)][rp(0x608)](kN),
        ) ||
          this[rp(0x10dc)][rp(0x608)](kM[rp(0x1350)]) ||
          kM["setType"](
            "minecraft:air",
          ));
    }
  },
  dj = class {
    static [lI(0xfb4)](kM, kN, kO) {
      const rq = lI;
      let kQ = kM["spawnEntity"](
        rq(0x11b8),
        kN,
      );
      ((kQ[rq(0x9f3)] = kO),
        kQ[rq(0xf9b)](
          new l(aN[rq(0xa6b)](0x0, 0.01), 0.05, aN[rq(0xa6b)](0x0, 0.01)),
        ));
    }
  },
  dk = new dh(),
  dm = class {
    constructor(kM, kN) {
      const ru = lI;
      ((this[ru(0x1169)] = kN),
        ((this["id"] = kM["id"]),
        (this[ru(0x17fd)] = kM[ru(0x17fd)]),
        (this[ru(0x168a)] = kM[ru(0x168a)])));
    }
    ["id"];
    [lI(0x17fd)];
    ["value"];
    [lI(0x1842)]() {
      const rv = lI;
      return {
        "id": this["id"],
        "startTime": this[rv(0x17fd)],
        "value": this[rv(0x168a)],
      };
    }
    ["getElapsedTime"]() {
      const rw = lI;
      return Date[rw(0x18d5)]() - this[rw(0x17fd)];
    }
    [lI(0x287)]() {
      const rx = lI;
      return Math[rx(0xdb2)](
        0x0,
        this["value"] -
          this["getElapsedTime"](),
      );
    }
    [lI(0x18df)]() {
      const ry = lI;
      return Math[ry(0xf18)](this[ry(0x287)]() / 0x32);
    }
    [lI(0x922)]() {
      const rz = lI;
      return this[rz(0x1042)]() >= this[rz(0x168a)];
    }
    [lI(0xd9a)]() {
      const rA = lI;
      ((this["startTime"] = Date[rA(0x18d5)]()),
        this[rA(0x1169)][rA(0x7bc)]());
    }
  },
  dp = class lx {
    constructor(kM) {
      const rB = lI;
      ((this[rB(0xa93)] = kM),
        (this[rB(0xc63)](), lx[rB(0xfc8)]["set"](kM, this)));
    }
    static [lI(0xfc8)] = new WeakMap();
    [lI(0x60a)] = new Map();
    static [lI(0x16b8)](kM) {
      const rC = lI;
      return (
        this[rC(0xfc8)][rC(0x184f)](kM) ||
          this[rC(0xfc8)][rC(0xa01)](kM, new lx(kM)),
        this["instances"][rC(0x2f2)](kM)
      );
    }
    ["clearCooldown"](kM) {
      const rD = lI;
      (this[rD(0x60a)][rD(0x474)](kM), this[rD(0x7bc)]());
    }
    [lI(0x27a)](kM) {
      const rE = lI;
      return this[rE(0x60a)][rE(0x2f2)](kM);
    }
    [lI(0x16ec)]() {
      const rF = lI;
      return [...this[rF(0x60a)]["values"]()];
    }
    [lI(0xfcf)](kM) {
      const rG = lI;
      return this[rG(0x60a)][rG(0x184f)](kM);
    }
    [lI(0xaf8)](kM) {
      const rH = lI;
      return (
        this["getCooldown"](kM)?.[
          rH(0x922)
        ]() ?? !0x0
      );
    }
    ["saveCooldowns"]() {
      const rI = lI;
      let kM = this[rI(0x16ec)]()[rI(0x186b)]((kN) => kN[rI(0x1842)]());
      this[rI(0xa93)]["set"](rI(0x2d8), kM);
    }
    [lI(0x1602)](kM, kN) {
      const rJ = lI;
      let kO = this["getCooldown"](kM);
      if (kO) return ((kO[rJ(0x168a)] = kN), kO[rJ(0xd9a)](), kO);
      {
        let kQ = new dm(
          {
            "id": kM,
            "startTime": Date[rJ(0x18d5)](),
            "value": kN,
          },
          this,
        );
        return (
          this[rJ(0x60a)]["set"](kQ["id"], kQ),
          this[rJ(0x7bc)](),
          kQ
        );
      }
    }
    [lI(0xc63)]() {
      const rK = lI;
      let kM = this[rK(0xa93)]["get"](
          "cooldowns",
        ),
        kN = Array["isArray"](kM) ? kM : [];
      for (let kO of kN)
        this[rK(0x60a)][rK(0xa01)](kO["id"], new dm(kO, this));
    }
  },
  dq = class {
    constructor(kM, kN, kO) {
      const rL = lI;
      ((this[rL(0x1889)] = kM),
        (this[rL(0x139f)] = kO),
        (this[rL(0xc96)] = kN));
    }
    ["masteryPercent"];
    get ["id"]() {
      const rM = lI;
      return this[rM(0x1889)];
    }
    get [lI(0x120f)]() {
      const rN = lI;
      return parseFloat((this[rN(0xc96)] / 0x64 + 0x1)[rN(0x76e)](0x2));
    }
    [lI(0x113b)](kM) {
      const rO = lI;
      this[rO(0x14c4)](this[rO(0xc96)] + kM);
    }
    ["removePercentage"](kM) {
      const rP = lI;
      this[rP(0x14c4)](this[rP(0xc96)] - kM);
    }
    [lI(0x14c4)](kM) {
      const rQ = lI;
      let kN = i(kM, 0x0, 0x64);
      kN != this[rQ(0xc96)] &&
        ((this[rQ(0xc96)] = kN),
        this["masteryManager"][
          "saveMasteries"
        ]());
    }
  },
  du = class {
    constructor(kM) {
      const rR = lI;
      ((this[rR(0xa93)] = kM),
        ((this[rR(0x138e)] =
          this[rR(0xa93)]["get"](
            "masteries",
          ) || {}),
        this[rR(0x623)]()));
    }
    ["masteriesMap"] = new Map();
    [lI(0x138e)];
    [lI(0x177c)](kM) {
      const rS = lI;
      if (!this[rS(0x1043)][rS(0x184f)](kM)) {
        let kN = new dq(kM, 0x0, this);
        this[rS(0x1043)]["set"](kM, kN);
      }
    }
    ["getMastery"](kM) {
      const rT = lI;
      return this[rT(0x1043)][rT(0x2f2)](kM);
    }
    [lI(0x119d)]() {
      const rU = lI;
      (this[rU(0x1043)][rU(0xcde)](
        (kM) => (this[rU(0x138e)][kM["id"]] = kM[rU(0xc96)]),
      ),
        this[rU(0xa93)]["set"](rU(0xb70), this[rU(0x138e)]));
    }
    [lI(0x623)]() {
      const rV = lI;
      for (let kM in this[
        "masteriesData"
      ])
        if (!this[rV(0x1043)][rV(0x184f)](kM)) {
          let kN = new dq(
            kM,
            this["masteriesData"][kM],
            this,
          );
          this[rV(0x1043)]["set"](kM, kN);
        }
    }
  };
import { system as dv } from "@minecraft/server";
var dw = class {
    constructor(kM, kN) {
      const rW = lI;
      ((this[rW(0x314)] = kM),
        (this[rW(0x1698)] = kN),
        (this[rW(0xf95)] = kM[rW(0xf95)]));
    }
    [lI(0xf95)];
    [lI(0x86e)] = Date[lI(0x18d5)]();
    ["cooldownDuration"] = 0x3e8;
    [lI(0x130e)] = 0x0;
    [lI(0x3ce)] = 0x1;
    get [lI(0xc3e)]() {
      const rX = lI;
      return this[rX(0x171f)]?.[rX(0x651)]
        ? k[rX(0x35a)](
            this[rX(0xf95)][rX(0x430)],
            this["target"][rX(0x430)],
          )
        : 0x0;
    }
    get [lI(0x176d)]() {
      const rY = lI;
      return (
        this[
          "lastExecutionTime"
        ] +
          this[rY(0x187)] >
        Date[rY(0x18d5)]()
      );
    }
    get [lI(0x171f)]() {
      const rZ = lI;
      return this["dbeEntity"][rZ(0x171f)];
    }
    [lI(0x11d5)]() {}
    [lI(0x12fc)]() {
      const s0 = lI;
      this[s0(0x86e)] = Date[s0(0x18d5)]();
    }
  },
  dx = class extends dw {
    constructor(kM, kN) {
      const s1 = lI;
      (super(kM, kN), (this[s1(0x187)] = 0xbb8), (this[s1(0x3ce)] = 0.7));
    }
    [lI(0x11d5)]() {
      const s2 = lI;
      if (
        !this["target"] ||
        this[s2(0x314)][s2(0x17b0)] ||
        this[s2(0xc3e)] >= 0x10
      )
        return;
      let kM = this[s2(0x314)][s2(0x15e7)]["getSkill"](
        s2(0x907),
      );
      if (!kM) return;
      (kM[s2(0x673)](),
        this["startCooldown"]());
      let kN = 0x0,
        kO = this["dbeEntity"][s2(0x230)](() => {
          const s3 = s2;
          ((kN >= 0x3c || this[s3(0xc3e)] <= 0x2) &&
            (kM[s3(0xf13)](), dv["clearRun"](kO)),
            kN++);
        });
    }
  };
import { system as dy } from "@minecraft/server";
import {
  Player as dz,
  system as dA,
} from "@minecraft/server";
var dB = class extends dw {
  constructor(kM, kN) {
    (super(kM, kN),
      (this[
        "cooldownDuration"
      ] = 0x1f40),
      (this["triggerChance"] = 0.2));
  }
  [lI(0x11d5)]() {
    const s4 = lI;
    if (
      !this[s4(0x171f)] ||
      this[s4(0x314)][
        "isLoadingAttack"
      ] ||
      this[s4(0xc3e)] <= 0x4 ||
      this[s4(0xc3e)] > 0x8 ||
      this[s4(0x314)][s4(0x3a6)][
        "currentTransformation"
      ][s4(0x15c1)]
    )
      return;
    let kM = this[s4(0x314)][s4(0x15e7)][s4(0x143f)](
      "rapid_movement",
    );
    kM instanceof dO && (kM[s4(0x1869)](this[s4(0x171f)]), this[s4(0x12fc)]());
  }
};
import { skills_data as dC } from "./data/skills_data.js";
import { skills_data as dD } from "./data/skills_data.js";
import {
  Player as dE,
  system as dF,
} from "@minecraft/server";
import { skills_data as dG } from "./data/skills_data.js";
import { system as dH } from "@minecraft/server";
var dI = (kM) =>
    kM[lI(0xd77)]({ "translate": lI(0x1583) }),
  dJ = class {
    constructor(
      kM,
      kN,
      kO = { "enabled": !0x1 },
      kQ = 0x1,
    ) {
      const s5 = lI;
      ((this["dbeEntity"] = kM),
        (this[s5(0x312)] = kN),
        (this[s5(0x54d)] = kO),
        (this[s5(0x15b4)] = kQ));
      let kR = dG[s5(0x485)]((kS) => kS["id"] === this["id"]);
      if (!kR)
        throw new Error(
          s5(0x24b) +
            this["id"] +
            "' n\u00e3o foi definida.",
        );
      ((this[s5(0x59a)] = kR),
        dH[s5(0x13f2)](() => {
          const s6 = s5;
          if (this[s6(0x1710)] && this[s6(0xe0a)])
            try {
              kM[s6(0xf95)][s6(0x36a)](this[s6(0xe0a)], !0x0);
            } catch {}
        }),
        this["masteryOptions"] &&
          this[s5(0x314)][s5(0xb70)][
            "addMastery"
          ](this["id"]));
    }
    [lI(0x59a)];
    [lI(0x1594)] = !0x1;
    get ["canBeUpgraded"]() {
      const s7 = lI;
      return this[s7(0x126a)] > 0x1;
    }
    get ["costPerLevel"]() {
      const s8 = lI;
      return this[s8(0x19a)]?.[s8(0xbec)] ?? 0x0;
    }
    get [lI(0x1517)]() {
      const s9 = lI;
      return this[s9(0x59a)][s9(0xb27)] ?? void 0x0;
    }
    get ["id"]() {
      return this["skillId"];
    }
    get [lI(0x1710)]() {
      const sb = lI;
      return this[sb(0x54d)]["enabled"] ?? !0x1;
    }
    get ["kiDrain"]() {
      const sc = lI;
      return this[sc(0x59a)][sc(0x1289)] ?? 0x0;
    }
    get ["kiDrainTrigger"]() {
      const sf = lI;
      return this[sf(0x59a)][sf(0x185f)] ?? sf(0x645);
    }
    get [lI(0x120f)]() {
      const sg = lI;
      return (
        this["dbeEntity"][sg(0xb70)][sg(0xac1)](
          this["id"],
        )?.[sg(0x120f)] ?? 0x1
      );
    }
    get [lI(0x15ee)]() {
      const sh = lI;
      return this[sh(0x59a)][sh(0x15ee)];
    }
    get [lI(0x126a)]() {
      const sj = lI;
      return Math["max"](
        ...this[sj(0xc9a)][sj(0x186b)]((kM) => kM[sj(0x8e0)][0x1]),
      );
    }
    get [lI(0x21b)]() {
      const sk = lI;
      return this[sk(0x59a)][sk(0x21b)] ?? !0x1;
    }
    get [lI(0xa4b)]() {
      const sm = lI;
      return this[sm(0x59a)][sm(0xa4b)] ?? {};
    }
    get ["propertyId"]() {
      const sp = lI;
      return this[sp(0x59a)][sp(0xe0a)];
    }
    get ["spawnChance"]() {
      const sq = lI;
      return this["skillData"][sq(0x171)] ?? 0x0;
    }
    get [lI(0x180e)]() {
      const su = lI;
      return this[su(0x59a)][su(0x180e)];
    }
    [lI(0xf13)]() {
      const sv = lI;
      (this[sv(0x54d)] && (this[sv(0x54d)][sv(0x129c)] = !0x1),
        this["propertyId"] &&
          this[sv(0x314)]["entity"][sv(0x36a)](
            this[sv(0xe0a)],
            !0x1,
          ),
        this["saveState"]());
    }
    [lI(0x673)]() {
      const sw = lI;
      if (
        this[sw(0x1289)] > 0x0 &&
        this[sw(0x314)]["ki"][sw(0x105f)] <= 0x0
      ) {
        this["dbeEntity"] instanceof gj &&
          dI(this[sw(0x314)][sw(0x193c)]);
        return;
      }
      (this["skillState"] &&
        (this[sw(0x54d)][sw(0x129c)] = !0x0),
        this["propertyId"] &&
          this[sw(0x314)][sw(0xf95)][sw(0x36a)](this[sw(0xe0a)], !0x0),
        this["saveState"]());
    }
    [lI(0x586)]() {
      const sx = lI;
      return this["level"] < this[sx(0x126a)]
        ? (this[sx(0x545)](this["level"] + 0x1), !0x0)
        : !0x1;
    }
    ["setLevel"](kM) {
      const sy = lI;
      this[sy(0x126a)] > 0x0 &&
        ((this[sy(0x15b4)] = Math[sy(0x1f5)](
          this["maxLevel"],
          kM,
        )),
        this[sy(0x813)]());
    }
    ["onTick"]() {}
    get ["tierIndex"]() {
      const sz = lI;
      let { currentTier: kM } = this;
      return kM ? this[sz(0xc9a)][sz(0x11c6)](kM) : -0x1;
    }
    get [lI(0xc9a)]() {
      const sA = lI;
      return this["skillData"][sA(0xc9a)] || [];
    }
    get [lI(0x19a)]() {
      const sB = lI;
      return this[sB(0xc9a)][sB(0x485)](
        (kM) =>
          this["level"] >=
            kM["levelRange"][0x0] &&
          this[sB(0x15b4)] <= kM[sB(0x8e0)][0x1],
      );
    }
    [lI(0x813)]() {
      const sC = lI;
      let kM =
          this[sC(0x314)][sC(0x6b3)][sC(0x2f2)]("skills") ??
          [],
        kN = kM["find"](
          (kO) => kO["id"] === this["id"],
        );
      (kN &&
        ((kN[sC(0x15b4)] = this[sC(0x15b4)]),
        (kN[sC(0x18c9)] = this[sC(0x54d)]),
        this[sC(0x314)][sC(0x6b3)][sC(0xa01)]("skills", kM)),
        this[sC(0x314)]["ki"][
          "updateAuraColor"
        ](),
        this[sC(0x314)][sC(0xe3f)][sC(0x2ac)](),
        this[sC(0x314)][sC(0x183f)][sC(0x377)]());
    }
  },
  dK = class {
    static ["skillTypesMap"] = new Map();
    static ["get"](kM) {
      const sD = lI;
      return this[sD(0x1195)][sD(0x2f2)](kM);
    }
    static ["has"](kM) {
      const sE = lI;
      return this[sE(0x1195)][sE(0x184f)](kM);
    }
    static [lI(0x8e8)](kM, kN) {
      const sF = lI;
      this[sF(0x1195)]["set"](kM, kN);
    }
  },
  dL = class {
    constructor(kM) {
      const sG = lI;
      this[sG(0x314)] = kM;
    }
    [lI(0x1184)] = 0x0;
    get ["selectedSkill"]() {
      const sH = lI;
      return (
        this[sH(0x1904)]()[
          this[
            "selectedSlotIndex"
          ]
        ] || void 0x0
      );
    }
    [lI(0x182)]() {
      const sI = lI;
      let kM =
        this[
          "getEquippedSkills"
        ]()["length"];
      kM && ((this[sI(0x1184)] = ++this[sI(0x1184)] % kM), this[sI(0x610)]());
    }
    ["getEquippedSkills"]() {
      const sJ = lI;
      return this[sJ(0x314)][sJ(0x15e7)]
        [sJ(0x1778)](sJ(0x1419))
        [sJ(0xc5e)](({ isEnabled: kM }) => kM);
    }
    [lI(0x610)]() {
      const sK = lI;
      if (this[sK(0x314)] instanceof gj) {
        let { title: kM } = this[sK(0x314)],
          kN = this[sK(0x1904)]();
        kN["length"] &&
          (kM[sK(0xa01)](sK(0x1175), this[sK(0x1184)]),
          kN[sK(0xcde)](({ id: kO }, kQ) => {
            kM["set"](
              "technique_slot_" +
                kQ,
              kO,
            );
          }));
      }
    }
  },
  dM = class {
    constructor(kM) {
      const sL = lI;
      ((this["dbeEntity"] = kM),
        ((this[sL(0xfc3)] = kM[sL(0x6b3)][sL(0x2f2)](sL(0x15e7)) || []),
        this[sL(0x1432)]()));
      try {
        kM[sL(0xf95)][sL(0x36a)](sL(0x6df), 0x0);
      } catch {}
      kM[sL(0x230)](() => {
        const sM = sL;
        let kN = this[sM(0x1891)]();
        if (
          (kN[sM(0xcde)]((kO) => kO[sM(0x12e5)]()),
          dF[sM(0x1493)] % 0x32 === 0x0)
        ) {
          let { attributes: kO, masteries: kQ } =
              this["dbeEntity"],
            kR = !0x1;
          for (let kS of kN) {
            let { isEnabled: kT, masteryOptions: kV } = kS;
            !kT ||
              !kV ||
              (kV[sM(0x1258)] === sM(0x16d4) &&
                (kQ["getMastery"](
                  kS["id"],
                )?.["addPercentage"](
                  0x1,
                ),
                (kR = !0x0)),
              kV["hasDecay"] &&
                (kQ["getMastery"](
                  kS["id"],
                )?.[sM(0x275)](0x1),
                (kR = !0x0)));
          }
          kR && kO[sM(0x377)]();
        }
      });
    }
    [lI(0xfc3)];
    ["skillsMap"] = new Map();
    ["addSkill"](kM) {
      const sN = lI;
      this[sN(0xfc3)][sN(0xfef)]({ "id": kM });
      let kN = this[sN(0x143f)](kM);
      (this["loadSkills"](),
        this[sN(0x813)](),
        this[sN(0x314)] instanceof gj &&
          this[sN(0x314)][sN(0x454)][sN(0x610)](),
        kN &&
          bH[sN(0x1247)](sN(0x1140), {
            "dbeEntity": this[sN(0x314)],
            "skill": kN,
          }));
    }
    [lI(0x10e0)](kM) {
      const sO = lI;
      let kN = dD["find"](({ id: kO }) => kO === kM);
      return kN && kN[sO(0xa4b)]
        ? cv[sO(0x4c7)](
            kN[sO(0xa4b)],
            this["dbeEntity"],
          )
        : !0x0;
    }
    [lI(0x142e)]() {
      const sP = lI;
      this[sP(0x1891)]()[sP(0xcde)]((kM) => {
        const sQ = sP;
        kM[sQ(0x1710)] && kM[sQ(0x180e)] !== sQ(0x1419) && kM[sQ(0xf13)]();
      });
    }
    ["getSkill"](kM) {
      const sR = lI;
      return this[sR(0xd01)][sR(0x2f2)](kM);
    }
    [lI(0x1778)](kM) {
      const sS = lI;
      return this[sS(0x1891)]()["filter"](
        (kN) => kN[sS(0x180e)] === kM,
      );
    }
    [lI(0x1891)]() {
      const sT = lI;
      return [...this[sT(0xd01)][sT(0x4f0)]()];
    }
    [lI(0x93b)]() {
      const sU = lI;
      let kM = {},
        kN = this[sU(0x1778)](sU(0x17ff))["filter"](
          ({ isEnabled: kR }) => kR,
        ),
        kO =
          this[sU(0x314)][sU(0x3a6)][sU(0xf93)][sU(0x1898)]?.[
            "overridableByLegendary"
          ];
      for (let kR of kN) {
        let { colorPriority: kS, colorOverrides: kT, id: kV } = kR;
        if (!(kV === sU(0x966) && !kO))
          for (let kW in kT) {
            let kY = kM[kW];
            (!kY || kS > kY[sU(0x130e)]) &&
              (kM[kW] = {
                "priority": kS,
                "color": kT[kW],
              });
          }
      }
      let kQ = {};
      for (let kZ in kM) kQ[kZ] = kM[kZ][sU(0x635)];
      return kQ;
    }
    [lI(0x6fa)](kM) {
      const sV = lI;
      return this[sV(0xd01)][sV(0x184f)](kM);
    }
    [lI(0x1045)](kM) {
      const sW = lI;
      return (
        this["skillsMap"]["get"](kM)?.[
          sW(0x1710)
        ] ?? !0x1
      );
    }
    [lI(0x6a1)](kM) {
      const sX = lI;
      if (this[sX(0x6fa)](kM)) {
        let kN = this[sX(0xfc3)][sX(0x7de)](({ id: kQ }) => kQ === kM);
        this[sX(0xfc3)]["splice"](kN, 0x1);
        let kO = this["skillsMap"][sX(0x2f2)](kM);
        if (kO) {
          if (
            (kO[sX(0xf13)](),
            this[sX(0xd01)]["delete"](kM),
            kO["propertyId"])
          )
            try {
              this[sX(0x314)][sX(0xf95)][sX(0x36a)](
                kO["propertyId"],
                !0x1,
              );
            } catch {}
          this[sX(0x314)] instanceof gj &&
            kO instanceof dN &&
            kO["showHudIcon"] &&
            this[sX(0x314)][
              "statusIndicator"
            ][sX(0x11dd)](kO["id"]);
        }
        this["saveState"]();
      }
    }
    [lI(0x75e)]() {
      const sY = lI;
      let kM = this["getAllSkills"]();
      for (let { id: kN, spawnChance: kO } of kM)
        this[sY(0x10e0)](kN) &&
          Math[sY(0xa6b)]() * 0x64 < kO &&
          this[sY(0x6ff)](kN);
    }
    ["tryLearnSkill"](kM) {
      const sZ = lI;
      if (dK[sZ(0x184f)](kM)) {
        if (this[sZ(0x6fa)](kM))
          this[sZ(0x314)][sZ(0xf95)] instanceof dE &&
            this[sZ(0x314)][sZ(0xf95)][sZ(0xd77)]({
              "translate": sZ(0x118e),
            });
        else
          return (
            this[sZ(0x13bc)](kM),
            this[sZ(0x314)] instanceof gj &&
              this[sZ(0x314)][sZ(0xf95)][
                "sendMessage"
              ]({
                "rawtext": [
                  {
                    "translate": sZ(0x172f),
                    "with": {
                      "rawtext": [
                        {
                          "translate":
                            "skill." + kM,
                        },
                      ],
                    },
                  },
                ],
              }),
            this[sZ(0x143f)](kM)
          );
      }
    }
    [lI(0x1432)]() {
      const t0 = lI;
      for (let kM of this[
        "unlockedSkills"
      ])
        if (!this[t0(0xd01)][t0(0x184f)](kM["id"])) {
          let kN = dK["get"](kM["id"]);
          kN &&
            this[t0(0xd01)][t0(0xa01)](
              kM["id"],
              new kN(
                this["dbeEntity"],
                kM["id"],
                kM[t0(0x18c9)],
                kM[t0(0x15b4)],
              ),
            );
        }
    }
    ["saveState"]() {
      const t1 = lI;
      this["dbeEntity"]["data"][
        t1(0xa01)
      ](t1(0x15e7), this[t1(0xfc3)]);
    }
  };
bH["on"](lI(0xb66), ({ dbeEntity: kM }) => {
  const t2 = lI;
  if (!kM) return;
  let { skills: kN } = kM;
  kN[t2(0x142e)]();
  for (let kO of kN["getAllSkills"]())
    kO[t2(0x21b)] && kN[t2(0x6a1)](kO["id"]);
});
var dN = class extends dJ {
    ["skillData"];
    constructor(kM, kN, kO, kQ) {
      const t3 = lI;
      super(kM, kN, kO, kQ);
      let kR = dC[t3(0x485)]((kS) => kS["id"] === this["id"]);
      if (!kR || kR[t3(0x180e)] !== "common")
        throw new Error(t3(0x24b) + this["id"] + t3(0x281));
      this[t3(0x59a)] = kR;
    }
    get [lI(0x1898)]() {
      return this["skillData"][
        "auraProperties"
      ];
    }
    get [lI(0x1304)]() {
      const t4 = lI;
      return this[t4(0x19a)]?.[t4(0x1304)] || {};
    }
    get [lI(0x1813)]() {
      const t5 = lI;
      return (
        this[t5(0x59a)][
          "colorPriority"
        ] ?? 0x0
      );
    }
    get [lI(0x1710)]() {
      const t6 = lI;
      return this[t6(0xe5b)] || this[t6(0x54d)]["enabled"];
    }
    get ["isPassive"]() {
      const t7 = lI;
      return this[t7(0x59a)]["isPassive"];
    }
    get [lI(0x117e)]() {
      const t8 = lI;
      return this[t8(0x19a)] && this[t8(0x19a)][t8(0x117e)]
        ? this[t8(0x19a)][t8(0x117e)]
        : this[t8(0x59a)][t8(0x117e)];
    }
    get [lI(0x12f1)]() {
      const t9 = lI;
      return this["skillData"][t9(0x12f1)] ?? !0x1;
    }
  },
  dO = class extends dN {
    [lI(0x1ce)];
    constructor(kM, kN, kO) {
      const tb = lI;
      super(kM, kN, kO);
      let { cooldowns: kQ } = kM;
      if (
        ((this[tb(0x1ce)] =
          kQ[tb(0x27a)](tb(0x38f)) || kQ[tb(0x1602)](tb(0x38f), 0x3e8)),
        !(kM[tb(0xf95)] instanceof dz))
      ) {
        let { combatManager: kR } = kM;
        kR &&
          kR[tb(0xb25)](
            "rapid_movement",
            new dB(kM, kR),
          );
      }
    }
    async [lI(0x1869)](kM) {
      const tc = lI;
      if (
        (this[tc(0x286)](),
        await dA["waitTicks"](0x3),
        kM["isValid"])
      ) {
        let { location: kN } = kM,
          kO = this[tc(0x163c)](kM);
        this[tc(0x314)][tc(0xf95)][
          "tryTeleport"
        ](kO, {
          "checkForBlocks": !0x0,
          "facingLocation": new l(
            kN["x"],
            kN["y"] - 0.5,
            kN["z"],
          ),
        }) &&
          (await dA[tc(0xc8e)](0x3),
          this[tc(0x314)]["entity"][tc(0x651)] &&
            this[tc(0x286)]());
      }
    }
    ["tryTeleportToLocation"](
      kM,
    ) {
      const te = lI;
      this[te(0x286)]();
      let kN = this["dbeEntity"][te(0xf95)][
        te(0x341)
      ](kM, {
        "checkForBlocks": !0x0,
      });
      return (kN && dA[te(0xbc4)](() => this[te(0x286)](), 0x3), kN);
    }
    [lI(0x12e5)]() {
      const tf = lI;
      if (
        this[tf(0x314)] instanceof gj &&
        this[tf(0x1ce)][tf(0x922)]() &&
        this["dbeEntity"][
          "player"
        ][tf(0xd90)]
      ) {
        let kM = this[tf(0x314)][tf(0xf95)][tf(0x3c5)]();
        for (let kN of kM) {
          let { distance: kO, entity: kQ } = kN;
          this[tf(0x706)](kQ) &&
            (kO > 0x20 ||
              (this[tf(0x1869)](kQ),
              this[
                "rapidMovementCooldown"
              ][tf(0xd9a)]()));
        }
      }
    }
    [lI(0x286)]() {
      const tg = lI;
      if (this[tg(0x314)][tg(0xf95)][tg(0x651)]) {
        let { dimension: kM, location: kN } = this[tg(0x314)][tg(0xf95)];
        (kM[tg(0xf02)](tg(0x68c), kN),
          kM["playSound"](tg(0xd52), kN));
      }
    }
    [lI(0x163c)](kM) {
      const th = lI;
      let kN = kM[th(0x5c1)]();
      kN["y"] = 0x0;
      let { dimension: kO, location: kQ } = kM,
        kR = k[th(0xb0b)](kQ, k["scale"](kN, -0x2));
      for (let kS = 0x0; kS <= 0x2; kS++) {
        let kT = new l(kR["x"], kR["y"] + kS, kR["z"]);
        if (kO[th(0xd31)](kT)?.[th(0x5b0)]) return kT;
      }
      return kR;
    }
    [lI(0x706)](kM) {
      const tj = lI;
      return kM instanceof gj ? !0x0 : fy(kM)?.[tj(0x1119)] === !0x0;
    }
  };
import { skills_data as dP } from "./data/skills_data.js";
import {
  InputPermissionCategory as dQ,
  system as dR,
} from "@minecraft/server";
import { system as dS } from "@minecraft/server";
var dT = class ly {
  constructor(kM) {
    const tk = lI;
    ((this[tk(0xf95)] = kM),
      ((this[tk(0x6b3)] = bB(kM, tk(0x14fe))),
      (this[
        "kiAttackProperties"
      ] = this["data"][tk(0x2f2)](tk(0x139b)))));
  }
  static [lI(0xfc8)] = new WeakMap();
  ["data"];
  [lI(0x28d)];
  static [lI(0x3f0)](kM) {
    const tm = lI;
    this[tm(0xfc8)]["has"](kM) &&
      this["instances"]["delete"](
        kM,
      );
  }
  static [lI(0x16b8)](kM) {
    const tp = lI;
    if (kM["isValid"]) {
      if (!this[tp(0xfc8)][tp(0x184f)](kM)) {
        let kN = new ly(kM);
        this[tp(0xfc8)][tp(0xa01)](kM, kN);
      }
      return this[tp(0xfc8)][tp(0x2f2)](kM);
    }
  }
  get ["attackSpeed"]() {
    const tq = lI;
    return (
      this[
        "kiAttackProperties"
      ][tq(0x8e6)] ?? 0x1
    );
  }
  get ["baseDamage"]() {
    const tt = lI;
    return this[tt(0x28d)][tt(0x7b4)] ?? 0x1;
  }
  get [lI(0x238)]() {
    const tu = lI;
    return this[tu(0x28d)][tu(0x238)] ?? 0x1;
  }
  get ["breaksBlocks"]() {
    const tv = lI;
    return this[tv(0x28d)][tv(0xedf)] ?? !0x0;
  }
  get [lI(0xdd1)]() {
    const tw = lI;
    return this[tw(0x28d)][tw(0x180e)] === tw(0x12fb)
      ? (this[
          "kiAttackProperties"
        ][tw(0xdd1)] ?? !0x1)
      : !0x1;
  }
  get [lI(0xb78)]() {
    const tx = lI;
    return this[tx(0x28d)][tx(0xb78)];
  }
  get [lI(0x1082)]() {
    const ty = lI;
    return this[ty(0x28d)][ty(0x1082)];
  }
  get [lI(0x11e1)]() {
    const tz = lI;
    return this[tz(0x7b4)] * this[tz(0x131a)];
  }
  get [lI(0x131a)]() {
    const tA = lI;
    return (
      this[
        "kiAttackProperties"
      ][tA(0x131a)] ?? 0x1
    );
  }
  get ["explosionPower"]() {
    const tB = lI;
    return this[
      "kiAttackProperties"
    ][tB(0x10f1)];
  }
  get [lI(0x6be)]() {
    return !!(
      this["color0"] || this["color1"]
    );
  }
  get ["isMoving"]() {
    const tC = lI;
    return (
      k[tC(0x7b6)](
        this[tC(0xf95)]["getVelocity"](),
      ) !== 0x0
    );
  }
  get ["owner"]() {
    const tD = lI;
    let kM = this[tD(0xf95)][tD(0x15cf)](
      "minecraft:projectile",
    )?.[tD(0xb8a)];
    return kM?.[tD(0x651)] ? kM : void 0x0;
  }
  [lI(0x32e)](kM) {
    const tE = lI;
    ((this[
      "kiAttackProperties"
    ][tE(0xb78)] = kM[tE(0xb78)]),
      (this[
        "kiAttackProperties"
      ][tE(0x1082)] = kM[tE(0x1082)]),
      this[tE(0x20e)]());
  }
  ["setPowerPercent"](kM) {
    const tF = lI;
    ((this[tF(0x28d)][tF(0x131a)] = (this[tF(0xd0c)]() * kM) / 0x64),
      this[tF(0x20e)]());
  }
  [lI(0xa6a)](kM) {
    const tG = lI;
    ((this[tG(0x28d)] = { ...kM }),
      this["saveProperties"](),
      this[tG(0xf95)]["setProperty"](
        "dbe:attack_type",
        this[tG(0x28d)][tG(0x180e)],
      ),
      this[tG(0xf95)][tG(0x36a)](
        "dbe:has_spiral",
        this[
          "kiAttackProperties"
        ]["hasSpiral"] ?? !0x1,
      ),
      this[tG(0xf95)][tG(0xfea)](
        "dbe:become_" +
          this[tG(0x28d)]["type"],
      ),
      kM["type"] === "beam" && this[tG(0xd4d)]());
  }
  [lI(0x652)](kM) {
    const tH = lI;
    let kN = i(Math["round"](kM), 0x1, 0x14);
    this[tH(0xf95)]["triggerEvent"](
      "dbe:scale_" + kN,
    );
  }
  ["calculateDamageMultiplier"]() {
    const tI = lI;
    if (this[tI(0xb8a)]) {
      let kM = fy(this[tI(0xb8a)]);
      if (kM) {
        let { attributes: kN } = kM,
          kO = kN[tI(0x4e0)](tI(0xdb8));
        if (kO) return kO[tI(0x12a2)];
      }
    }
    return 0x1;
  }
  ["saveProperties"]() {
    const tJ = lI;
    (this[tJ(0x6b3)][tJ(0xa01)](
      "properties",
      this[tJ(0x28d)],
    ),
      this[tJ(0xc2c)]());
  }
  [lI(0xd4d)]() {
    const tK = lI;
    let kM = this["entity"][tK(0x430)],
      { baseScale: kN } = this,
      kO = dS["runInterval"](() => {
        const tL = tK;
        if (!this[tL(0xf95)][tL(0x651)]) {
          dS["clearRun"](kO);
          return;
        }
        if (this[tL(0x155f)]) {
          let kQ = k[tL(0x35a)](
              this[tL(0xf95)]["location"],
              kM,
            ),
            kR = i(kQ / kN, 0x0, 0x80);
          this["entity"][tL(0x36a)](tL(0x1c7), kR);
        }
      });
  }
  ["updateColors"]() {
    const tM = lI;
    let kM = (kQ) => i(Math["floor"](kQ * 0xff), 0x0, 0xff),
      { color0: kN, color1: kO } = this;
    if (kN) {
      let kQ = aH[tM(0x3b6)](kN);
      (this[tM(0xf95)][tM(0x36a)](
        "dbe:color_1_r",
        kM(kQ[tM(0x16f5)]),
      ),
        this["entity"][tM(0x36a)](
          tM(0x3ed),
          kM(kQ[tM(0xa7d)]),
        ),
        this[tM(0xf95)][tM(0x36a)](tM(0xea3), kM(kQ[tM(0x149d)])));
    }
    if (kO) {
      let kR = aH[tM(0x3b6)](kO);
      (this[tM(0xf95)][tM(0x36a)](
        "dbe:color_2_r",
        kM(kR[tM(0x16f5)]),
      ),
        this["entity"][tM(0x36a)](
          tM(0x2e8),
          kM(kR["green"]),
        ),
        this[tM(0xf95)][tM(0x36a)](tM(0x5c4), kM(kR[tM(0x149d)])));
    }
  }
};
function dU(kM) {
  const tN = lI;
  return dT[tN(0x16b8)](kM);
}
var dV = class {
    [lI(0xce6)](kM) {
      const tO = lI;
      let kN = dU(kM);
      if (!kN) return;
      let kO = this[tO(0x16a6)](
        kM[tO(0x102a)],
        kM[tO(0x430)],
        kN[tO(0x238)] * 0x2,
      );
      for (let kQ of kO)
        kN !== kQ &&
          kQ &&
          kN[tO(0x11e1)] > kQ[tO(0x11e1)] &&
          kQ[tO(0xf95)][tO(0x341)](kM["location"], {
            "keepVelocity": !0x0,
          });
    }
    [lI(0x16a6)](kM, kN, kO) {
      const tP = lI;
      let kQ = kM[tP(0x400)]({
          "type": tP(0x9eb),
          "location": kN,
          "maxDistance": kO,
        }),
        kR = [];
      for (let kS of kQ) {
        let kT = dU(kS);
        kT && kR[tP(0xfef)](kT);
      }
      return kR;
    }
  },
  dW = new dV(),
  dX = class extends dJ {
    [lI(0x59a)];
    [lI(0x1594)] = !0x0;
    ["isLoadingAttack"] = !0x1;
    ["kiAttackProperties"];
    constructor(kM, kN, kO) {
      const tQ = lI;
      super(kM, kN, kO);
      let kQ = dP[tQ(0x485)]((kS) => kS["id"] === this["id"]);
      if (!kQ || kQ[tQ(0x180e)] !== tQ(0x1419))
        throw new Error(
          "Skill '" + this["id"] + tQ(0x281),
        );
      this[tQ(0x59a)] = kQ;
      let kR =
        this[tQ(0x59a)][tQ(0x180e)] === tQ(0x1419) &&
        this[tQ(0x59a)][tQ(0x28d)];
      if (!kR) throw new Error(tQ(0x24b) + this["id"] + tQ(0x12cc));
      this[
        "kiAttackProperties"
      ] = JSON[tQ(0xf22)](JSON[tQ(0x918)](kR));
    }
    get [lI(0x18fc)]() {
      const tR = lI;
      return this[tR(0x59a)][tR(0x18fc)] ?? !0x1;
    }
    get ["chargeSpeed"]() {
      const tS = lI;
      return this[tS(0x28d)][tS(0x16ce)] ?? 0x1;
    }
    get [lI(0xb78)]() {
      const tT = lI;
      let { color0: kM } =
        this[
          "kiAttackProperties"
        ];
      return kM ?? this[tT(0x314)]["ki"][tT(0x189c)]();
    }
    get ["color1"]() {
      const tU = lI;
      let { color1: kM } = this[tU(0x28d)];
      return kM ?? this[tU(0x314)]["ki"][tU(0x189c)]();
    }
    get [lI(0x1090)]() {
      const tV = lI;
      return this[tV(0x28d)][tV(0x1090)] ?? !0x1;
    }
    get [lI(0x1710)]() {
      return !0x0;
    }
    get ["propertyIndex"]() {
      return this[
        "kiAttackProperties"
      ]["propertyIndex"];
    }
    ["getAttackOffset"]() {
      const tW = lI;
      let { location: kM } =
          this["dbeEntity"][tW(0xf95)],
        kN =
          this["dbeEntity"][tW(0xf95)][tW(0x5c1)](),
        kO = this[tW(0x28d)][tW(0xead)] ?? [0x1, 0x1, 0x0],
        kQ = kO[0x0] * (this[tW(0x28d)][tW(0x238)] ?? 0x1),
        kR = { "x": 0x0, "y": 0x1, "z": 0x0 },
        kS = {
          "x": kN["z"] * kR["y"] - kN["y"] * kR["z"],
          "y": kN["x"] * kR["z"] - kN["z"] * kR["x"],
          "z": kN["y"] * kR["x"] - kN["x"] * kR["y"],
        };
      return {
        "x":
          kM["x"] +
          kN["x"] * kQ +
          kR["x"] * kO[0x1] +
          kS["x"] * kO[0x2],
        "y":
          kM["y"] +
          kN["y"] * kQ +
          kR["y"] * kO[0x1] +
          kS["y"] * kO[0x2],
        "z":
          kM["z"] +
          kN["z"] * kQ +
          kR["z"] * kO[0x1] +
          kS["z"] * kO[0x2],
      };
    }
    [lI(0x1781)](kM) {
      const tX = lI;
      try {
        let kN = this[tX(0x314)][tX(0xf95)][
            "dimension"
          ][tX(0x1490)](
            "dbe:ki_attack",
            this[tX(0x1696)](),
          ),
          kO = kN["getComponent"](
            tX(0x13da),
          ),
          kQ = dU(kN);
        if (kQ && kO) {
          ((kO[tX(0x350)] = 0x0),
            (kO["airInertia"] = 0x1),
            (kO[tX(0xdb4)] = 0x1),
            (kO[tX(0xb8a)] = this[tX(0x314)][tX(0xf95)]),
            kQ[tX(0xa6a)](this[tX(0x28d)]),
            kQ["setPowerPercent"](
              kM,
            ),
            kQ[tX(0x652)](kQ["baseScale"]),
            kQ["setColor"]({
              "color0": this["color0"],
              "color1": this[tX(0x1082)],
            }));
          let kR = this[
            "getAttackVelocity"
          ](this[tX(0x1456)](), kQ[tX(0x97f)]);
          kO[tX(0xfa3)](kR);
        }
      } catch {}
    }
    [lI(0x9d1)]() {
      const tY = lI;
      let { chargeBar: kM, ki: kN } = this[tY(0x314)];
      if (kN[tY(0x105f)] <= 0x0) return;
      let { startChargeSound: kO } =
          this[
            "kiAttackProperties"
          ],
        kQ = this[tY(0x314)] instanceof gj && this[tY(0x314)][tY(0x11ba)];
      if (
        (this[tY(0xccb)](),
        this["dbeEntity"][tY(0xf95)][
          "setProperty"
        ](tY(0x6df), this[tY(0x13ec)]),
        (this[tY(0x17b0)] = !0x0),
        this[tY(0x18fc)] ||
          (this["dbeEntity"] instanceof gj
            ? cb[tY(0x26d)](this[tY(0x314)]["entity"], {
                "id":
                  "charge_ki_attack",
                "permissionCategories":
                  [dQ[tY(0x600)]],
              })
            : this[tY(0x314)][tY(0xf95)][
                "triggerEvent"
              ](tY(0x4f8))),
        kO)
      ) {
        let { dimension: kR, location: kS } =
          this[tY(0x314)]["entity"];
        kR[tY(0x16c)](kO, kS);
      }
      dR[tY(0xbc4)](() => {
        const tZ = tY;
        if (!this["dbeEntity"][tZ(0xf95)][tZ(0x651)])
          return;
        let { location: kT } = this[tZ(0x314)]["entity"],
          kV = 0x0;
        (kM[tZ(0x1888)](this["chargeSpeed"]),
          kM[tZ(0x15d5)]((kW) => {
            const u0 = tZ;
            let { target: kY } = this[u0(0x314)],
              kZ =
                !(this[u0(0x314)] instanceof gj) &&
                Math["random"]() < 0.05 &&
                kW >= 0x32,
              l0 = kZ;
            (this["dbeEntity"] instanceof gj ||
              this["dbeEntity"][u0(0xf95)][
                u0(0x1543)
              ](kT, {
                "facingLocation":
                  kY?.[u0(0x430)],
              }),
              this[
                "ignoreAttackBar"
              ] && kW >= 0x64
                ? (this[u0(0xb85)](kW), kN[u0(0x111c)](kV), kM[u0(0xd9a)]())
                : (!this[
                    "isLoadingAttack"
                  ] ||
                    kZ) &&
                  ((l0 = !0x0),
                  kW >= 0x32 &&
                    (kN[u0(0x111c)](kV),
                    this["useSkill"](kW))),
              kQ && kW < 0x64 && (kV = (this[u0(0x1289)] * kW) / 0x64),
              (l0 ||
                kN["currentValue"] - kV <=
                  0x0) &&
                (kM[u0(0x146f)](), this[u0(0x17b6)]()));
          }));
      }, 0x2);
    }
    ["stopCharge"]() {
      const u1 = lI;
      ((this[u1(0x17b0)] = !0x1),
        dR[u1(0xbc4)](
          () =>
            this["dbeEntity"][u1(0xf95)][u1(0x36a)](
              u1(0x6df),
              0x0,
            ),
          0x5,
        ),
        this[u1(0x18fc)] ||
          dR[u1(0xbc4)](() => {
            const u2 = u1;
            this[
              "isLoadingAttack"
            ] ||
              (this["dbeEntity"] instanceof gj
                ? cb[
                    "unblockInputPermission"
                  ](this[u2(0x314)][u2(0xf95)], u2(0xa12))
                : this[u2(0x314)][u2(0xf95)][
                    "triggerEvent"
                  ](u2(0x3e4)));
          }, 0xa));
    }
    [lI(0xb85)](kM) {
      const u3 = lI;
      let { shootSound: kN } =
        this[
          "kiAttackProperties"
        ];
      (this[u3(0x314)]["entity"][u3(0x36a)](u3(0x6df), -0x1),
        this[u3(0x1781)](kM),
        this[u3(0x1090)] &&
          dR["runTimeout"](
            () =>
              this[u3(0x314)][u3(0xf95)][u3(0x36a)](
                u3(0x6df),
                this[u3(0x13ec)],
              ),
            0x1,
          ),
        kN &&
          this[u3(0x314)][u3(0xf95)][u3(0x102a)][u3(0x16c)](
            kN,
            this[u3(0x314)]["entity"][u3(0x430)],
          ));
    }
    [lI(0x1456)]() {
      const u4 = lI;
      let { target: kM } = this[u4(0x314)];
      if (!(this[u4(0x314)] instanceof gj) && kM) {
        let kN = {
          "x": kM[u4(0x430)]["x"],
          "y": kM[u4(0x430)]["y"] + 0x1,
          "z": kM[u4(0x430)]["z"],
        };
        return k[u4(0xcdb)](
          k[u4(0xb0b)](
            kN,
            this[
              "getAttackOffset"
            ](),
          ),
        );
      }
      return this[u4(0x314)][u4(0xf95)][u4(0x5c1)]();
    }
    [lI(0x1794)](kM, kN) {
      return {
        "x": kM["x"] * kN,
        "y": kM["y"] * kN,
        "z": kM["z"] * kN,
      };
    }
    [lI(0xccb)]() {
      const u5 = lI;
      (this[u5(0x314)][u5(0xe3f)][
        "setColorProperty"
      ](
        0x0,
        this[u5(0xb78)],
        "dbe:ki_attack_color",
      ),
        this["dbeEntity"][u5(0xe3f)][u5(0xf58)](
          0x1,
          this[u5(0x1082)],
          u5(0x8a8),
        ));
    }
  },
  dY = class extends dw {
    constructor(kM, kN) {
      const u6 = lI;
      (super(kM, kN), (this[u6(0x187)] = 0x1388), (this[u6(0x3ce)] = 0.5));
    }
    async [lI(0x11d5)]() {
      const u7 = lI;
      if (
        !this[u7(0x171f)] ||
        this[u7(0x314)][u7(0x3a6)][u7(0xf93)][u7(0x15c1)] ||
        this["dbeEntity"][u7(0x17b0)]
      )
        return;
      let { distanceToTarget: kM } = this;
      if (kM > 0x30) return;
      if (
        (!!this[u7(0x171f)]["getProperty"](
          u7(0x6df),
        ) &&
          kM < 0x10) ||
        kM < 0x10
      ) {
        if (this["trySpread"]())
          await dy["waitTicks"](0x1);
        else return;
      }
      let { skills: kN } = this[u7(0x314)],
        kO = kN[u7(0x1778)](u7(0x1419)),
        kQ = Math[u7(0x1498)](
          Math["random"]() * kO[u7(0x6e9)],
        ),
        kR = kO[kQ];
      kR instanceof dX && (this[u7(0x12fc)](), kR[u7(0x9d1)]());
    }
    [lI(0x17b7)]() {
      const u8 = lI;
      if (!this[u8(0x171f)]) return !0x1;
      let kM = this["dbeEntity"][u8(0x15e7)][
          u8(0x143f)
        ](u8(0x38f)),
        kN = 0x18,
        kO = {
          "x": aN[u8(0xa6b)](-kN, kN),
          "y": 0x0,
          "z": aN[u8(0xa6b)](-kN, kN),
        };
      if (kM instanceof dO) {
        let kQ = k[u8(0x5bc)](this[u8(0x171f)][u8(0x430)], kO);
        return kM[u8(0xdbe)](kQ);
      }
      return !0x1;
    }
  };
import { system as dZ } from "@minecraft/server";
var e0 = class extends dw {
    constructor(kM, kN) {
      super(kM, kN);
    }
    [lI(0x11d5)]() {
      const u9 = lI;
      if (!this[u9(0x171f)] || this[u9(0x314)][u9(0x17b0)]) return;
      let kM = this[u9(0xf95)][
          "getComponent"
        ]("minecraft:riding"),
        kN = this["target"][u9(0xc79)],
        { isFlying: kO } = this[u9(0x1698)];
      if (kM) {
        (kM[u9(0xbad)][u9(0x1596)](),
          this["startCooldown"]());
        return;
      }
      if (kN && kO && this[u9(0xc3e)] < 0x10) {
        this[u9(0xd12)]();
        return;
      }
      if (!kN && !kO && this[u9(0xc3e)] >= 0x10) {
        this[u9(0x42d)]();
        return;
      }
    }
    [lI(0xd12)]() {
      const ub = lI;
      (this[ub(0xf95)]["triggerEvent"](
        ub(0x1e6),
      ),
        this[ub(0xf95)]["dimension"][ub(0x16c)](
          ub(0x699),
          this[ub(0xf95)][ub(0x430)],
        ),
        this[ub(0x12fc)](),
        dZ[ub(0x13f2)](() =>
          this["entity"][
            "clearVelocity"
          ](),
        ));
    }
    [lI(0x42d)]() {
      const uc = lI;
      (this[uc(0xf95)][uc(0xfea)](uc(0x12be)),
        this[uc(0xf95)]["dimension"][uc(0x16c)](
          "common.bukujyutsu_up",
          this["entity"][uc(0x430)],
        ),
        this[uc(0x12fc)]());
    }
  },
  e1 = class extends dw {
    constructor(kM, kN) {
      const uf = lI;
      (super(kM, kN),
        (this[
          "cooldownDuration"
        ] = 0x1770),
        (this[uf(0x3ce)] = 0.4));
    }
    ["onTimedExecution"]() {
      const ug = lI;
      this[ug(0x171f)] &&
        this[
          "distanceToTarget"
        ] >= 0x4 &&
        this[ug(0xc3e)] <= 0xf &&
        (this[ug(0xf95)][ug(0xfea)](ug(0x1939)),
        this["startCooldown"]());
    }
  },
  e2 = class extends dw {
    constructor(kM, kN) {
      super(kM, kN);
    }
    ["onTimedExecution"]() {
      const uh = lI;
      if (
        !this[uh(0x171f)] ||
        this["dbeEntity"][uh(0x17b0)] ||
        this["dbeEntity"][uh(0x3a6)][
          "currentTransformation"
        ][uh(0x15c1)]
      )
        return;
      let { attributes: kM, transformations: kN } = this[uh(0x314)],
        kO = kN[uh(0x189f)](),
        kQ = kO[uh(0x6e9)];
      if (kQ) {
        let kR = kO[uh(0x11c6)](
          kN[
            "currentTransformation"
          ],
        );
        if (kQ - kR - 0x1 <= 0x0) return;
        let kS = fy(this[uh(0x171f)]);
        if (kS ? kM[uh(0x622)] < kS[uh(0x183f)][uh(0x622)] : !0x1) {
          let kT = kO[uh(0x11c6)](kN[uh(0xf93)]);
          (kO[Math[uh(0x1f5)](kQ - 0x1, kT + 0x1)][uh(0x12ed)](),
            this[uh(0x12fc)]());
        }
      }
    }
  },
  e3 = class {
    constructor(kM) {
      const uj = lI;
      this["dbeEntity"] = kM;
      try {
        (this[uj(0x314)]["entity"][uj(0xfea)](uj(0x3e4)),
          kM[uj(0x230)](() => {
            const uk = uj;
            this[uk(0xc6f)]()[uk(0xcde)]((kN) => {
              const um = uk;
              !kN["isInCooldown"] &&
                Math["random"]() < kN[um(0x3ce)] &&
                kN[
                  "onTimedExecution"
                ]();
            });
          }, 0x14));
      } catch (kN) {
        console[uj(0x1095)](kN);
      }
    }
    static [lI(0xfc8)] = new Set();
    [lI(0xa4a)] = new Map();
    [lI(0x1191)] = null;
    [lI(0xd0a)];
    get [lI(0x1659)]() {
      const up = lI;
      return !!this[up(0x314)][up(0xf95)][
        "getProperty"
      ](up(0x584));
    }
    [lI(0xb25)](kM, kN) {
      const uq = lI;
      (this["behaviorsMap"]["set"](
        kM,
        kN,
      ),
        (this[uq(0x1191)] = null));
    }
    [lI(0x17df)](kM) {
      const uu = lI;
      return this[uu(0xa4a)][uu(0x2f2)](kM);
    }
    [lI(0xc6f)]() {
      const uv = lI;
      return (
        this[uv(0x1191)] ||
          (this[uv(0x1191)] = [...this[uv(0xa4a)][uv(0x4f0)]()][uv(0x1338)](
            (kM, kN) => kM[uv(0x130e)] - kN["priority"],
          )),
        this["cachedBehaviors"]
      );
    }
  };
import { system as e4 } from "@minecraft/server";
var e5 = class {
  constructor(kM, kN) {
    const uw = lI;
    ((this[uw(0x314)] = kM), (this[uw(0x1918)] = kN));
  }
  ["increaseCallbacks"] =
    new Set();
  [lI(0x1172)] = 0x1;
  ["barValue"] = 0x0;
  [lI(0x50b)] = !0x1;
  get [lI(0x158a)]() {
    const ux = lI;
    return Math[ux(0x1498)](this[ux(0x105f)] / 0x2);
  }
  get [lI(0x105f)]() {
    const uy = lI;
    return Math[uy(0x1498)](this[uy(0x184a)]);
  }
  [lI(0xd9a)]() {
    const uz = lI;
    this[uz(0x184a)] = 0x0;
  }
  [lI(0x15d5)](kM) {
    const uA = lI;
    this[uA(0x1039)][uA(0x5bc)](kM);
  }
  [lI(0x1888)](kM) {
    const uB = lI;
    if (this[uB(0x50b)]) return;
    ((this[uB(0x50b)] = !0x0), kM && (this[uB(0x1172)] = kM));
    let kN = e4[uB(0x230)](() => {
      const uC = uB;
      if (
        !this[
          "increaseCallbacks"
        ][uC(0x7d6)] ||
        !this[uC(0x314)][uC(0xf95)][uC(0x651)]
      ) {
        e4[uC(0x468)](kN);
        return;
      }
      (this[uC(0x1039)][uC(0xcde)]((kO) =>
        kO(this["barValue"]),
      ),
        this[uC(0x50b)] &&
          ((this["barValue"] = Math[uC(0x1f5)](
            this[uC(0x184a)] + this[uC(0x1172)],
            0x64,
          )),
          this["update"]()));
    });
  }
  [lI(0x146f)]() {
    const uD = lI;
    (this[uD(0xd9a)](),
      (this[uD(0x50b)] = !0x1),
      this[uD(0x1039)]["clear"](),
      this[uD(0x314)] instanceof gj &&
        this[uD(0x314)][uD(0x415)][uD(0xa01)](
          this["barId"] + uD(0x192b),
        ));
  }
  ["update"]() {
    const uE = lI;
    this[uE(0x314)] instanceof gj &&
      this[uE(0x314)]["title"][uE(0xa01)](
        this[uE(0x1918)] + uE(0x192b),
        this[uE(0x158a)],
      );
  }
};
import { system as e6 } from "@minecraft/server";
var e7 = 0x14,
  e8 = 0x4,
  e9 = 0x5,
  eb = class {
    constructor(kM) {
      const uF = lI;
      ((this["dbeEntity"] = kM),
        kM[uF(0x230)](() => {
          const uG = uF;
          let { currentTick: kN } = e6;
          this[uG(0xd53)] < kN - e7 && this[uG(0x1916)]();
        }));
    }
    ["comboTickLock"] = !0x1;
    ["lastComboTicks"] =
      e6[lI(0x1493)];
    [lI(0xdd9)] = 0x0;
    ["lastDamageMultiplier"] = 0x1;
    [lI(0x185a)](kM) {
      const uH = lI;
      if (!this[uH(0xad3)]) {
        ((this[uH(0xad3)] = !0x0),
          e6[uH(0x13f2)](() => (this[uH(0xad3)] = !0x1)),
          this[uH(0x659)]());
        for (let kN of kM) kN?.[uH(0x651)] && this[uH(0xc2e)](kN);
      }
    }
    ["increaseMultiplier"]() {
      const uI = lI;
      let { currentTick: kM } = e6;
      (this[uI(0xdd9)]++,
        (this[uI(0x765)] = 0x1 + this[uI(0xdd9)] / 0x2),
        (this[uI(0xd53)] = kM));
    }
    [lI(0x1916)]() {
      const uJ = lI;
      this[uJ(0xdd9)] = 0x0;
    }
    [lI(0x77c)](kM, kN, kO) {
      const uK = lI;
      let kQ = kM[uK(0x15cf)](uK(0x1675));
      (!kQ || !kQ[uK(0x159c)](uK(0xfaa))) &&
        ((kO = kO ?? this[uK(0x314)][uK(0xf95)][uK(0x5c1)]()),
        kM[uK(0x396)](
          { "x": kO["x"] * kN, "z": kO["z"] * kN },
          0.1,
        ));
    }
    async [lI(0xc2e)](kM) {
      const uL = lI;
      let kN = fy(kM),
        { dimension: kO } = kM,
        kQ =
          kM["getHeadLocation"]();
      if (
        (this[uL(0x5fd)](),
        kN &&
          kN["guard"][uL(0x9e4)] &&
          kN["guard"][uL(0x1887)](
            this["dbeEntity"][uL(0xf95)],
          ),
        this[uL(0xdd9)] >= e8)
      ) {
        let kR = this["dbeEntity"][uL(0x15e7)][
          uL(0x143f)
        ](uL(0x38f));
        (kR instanceof dO &&
          (await e6[uL(0xc8e)](0x14),
          k["distance"](
            this[uL(0x314)][uL(0xf95)][uL(0x430)],
            kM[uL(0x430)],
          ) > 0x8 &&
            kR[
              "teleportToEntity"
            ](kM)),
          this[uL(0x77c)](kM, e9),
          this[uL(0x1916)]());
      }
      (kO[uL(0xf02)](
        "dbe:sword_impact_circle",
        kQ,
      ),
        kO[uL(0xf02)](uL(0xb33), kQ),
        aM[uL(0xaba)](
          this["dbeEntity"][uL(0xf95)],
          0.1,
          0.1,
        ));
    }
    ["playComboSoundEffects"]() {
      const uM = lI;
      let { dimension: kM, location: kN } = this[uM(0x314)][uM(0xf95)],
        kO = uM(0x1832);
      switch (this[uM(0xdd9)]) {
        case 0x2:
          kO = uM(0x4b9);
          break;
        case 0x3:
          kO = uM(0x13d8);
          break;
        case 0x4:
          kO = uM(0x48e);
          break;
      }
      (kM[uM(0x16c)](uM(0x1ae), kN), kM[uM(0x16c)](kO, kN));
    }
  },
  ec = class {
    constructor(kM) {
      const uN = lI;
      ((this[uN(0x314)] = kM),
        (this[uN(0x1182)] = kM[uN(0x6b3)]["get"](uN(0x1007)) ?? 0x0));
    }
    [lI(0x1182)];
    [lI(0xf6d)]() {
      const uO = lI;
      return this[uO(0x1182)] < -0x19
        ? uO(0xc9d)
        : this["alignmentValue"] >
            0x19
          ? uO(0x4bf)
          : uO(0xb52);
    }
    [lI(0x76a)](kM) {
      const uP = lI;
      this[uP(0x28f)](this[uP(0x1182)] + kM);
    }
    [lI(0xc5c)](kM) {
      this["setAlignment"](
        this["alignmentValue"] - kM,
      );
    }
    [lI(0x28f)](kM) {
      const uQ = lI;
      if (typeof kM != uQ(0x807)) throw new TypeError(uQ(0x2da));
      if (isNaN(kM)) throw new TypeError(uQ(0xec0));
      ((this[uQ(0x1182)] = i(kM, -0x64, 0x64)),
        this[uQ(0x314)]["data"]["set"](
          "alignment",
          this[uQ(0x1182)],
        ));
    }
  };
import { CONFIG as ef } from "./config/config.js";
import {
  Player as eg,
  system as eh,
} from "@minecraft/server";
var ej = class {
    constructor(kM, kN) {
      const uR = lI;
      ((this[uR(0x15e2)] = kM),
        (this[uR(0xa93)] = kN),
        (this[uR(0x168a)] =
          this["dataManager"][uR(0x2f2)](kM)));
    }
    [lI(0x168a)];
    [lI(0x7bf)] = !0x0;
    get [lI(0x105f)]() {
      const uS = lI;
      return (
        this[uS(0x1e3)] !== void 0x0 &&
          this["value"] > this[uS(0x1e3)] &&
          this[uS(0x12d4)](),
        this[uS(0x168a)] === void 0x0
          ? this["defaultValue"]
          : this["value"]
      );
    }
    get [lI(0x330)]() {
      const uT = lI;
      return this[uT(0x1e3)] ?? 0x0;
    }
    get ["id"]() {
      return this["valueId"];
    }
    get [lI(0x1e3)]() {}
    get [lI(0x1411)]() {}
    [lI(0x8f5)](kM) {
      const uU = lI;
      this[uU(0x1f7)](this[uU(0x105f)] + kM);
    }
    [lI(0x111c)](kM) {
      const uV = lI;
      this["setCurrent"](this[uV(0x105f)] - kM);
    }
    [lI(0x12d4)]() {
      const uW = lI;
      this[uW(0x1e3)] !== void 0x0 &&
        this["setCurrent"](this[uW(0x1e3)]);
    }
    [lI(0x1f7)](kM) {
      const uX = lI;
      if (typeof kM != uX(0x807)) throw new TypeError(uX(0x2da));
      if (isNaN(kM))
        throw new TypeError(
          "O valor fornecido n\u00e3o \u00e9 um n\u00famero v\u00e1lido.",
        );
      kM !== this[uX(0x168a)] &&
        (this[uX(0x7bf)] && (kM = Math[uX(0x1498)](kM)),
        this[uX(0x1e3)] !== void 0x0 && kM > this[uX(0x1e3)]
          ? (this[uX(0x168a)] = this[uX(0x1e3)])
          : this["minValue"] !== void 0x0 &&
              kM < this[uX(0x1411)]
            ? (this["value"] = this[uX(0x1411)])
            : (this[uX(0x168a)] = kM),
        this[uX(0xa93)][uX(0xa01)](
          this["id"],
          this["value"],
        ),
        this[uX(0x15c0)]());
    }
    [lI(0x15c0)]() {}
  },
  ek = class extends ej {
    constructor(kM) {
      const uY = lI;
      (super(uY(0x826), kM[uY(0x6b3)]), (this[uY(0x314)] = kM));
    }
    [lI(0xf12)] = new Map();
    get [lI(0x5b1)]() {
      const uZ = lI;
      return (this[uZ(0x105f)] * 0x64) / this[uZ(0x1e3)];
    }
    get ["maxValue"]() {
      const v0 = lI;
      let { stats: kM } =
        this["dbeEntity"][v0(0x183f)];
      return (
        kM["getStat"]("body")?.[v0(0x168a)] ||
        0x14
      );
    }
    get [lI(0x1411)]() {
      return 0x0;
    }
    [lI(0xf7e)](kM, kN) {
      const v1 = lI;
      if (
        this[v1(0x314)] instanceof gj &&
        !this["dbeEntity"][
          "isInActiveMode"
        ]
      )
        return 0x0;
      let kO = Math[v1(0x1498)](kM - this[v1(0x160b)](kM)),
        kQ = this[v1(0x105f)] - kO;
      if ((kN && this[v1(0xfae)](), kN instanceof eg)) {
        let kR = this[v1(0xf12)]["get"](kN) ?? 0x0;
        this[v1(0xf12)][v1(0xa01)](kN, kR + 0x1);
      }
      if (kQ <= 0x0) {
        let kS = kN?.[v1(0x651)],
          kT = kS ? fy(kN) : void 0x0,
          kV =
            this[v1(0x314)] instanceof gj &&
            kT?.[v1(0x15e7)][v1(0x1045)](v1(0x14a1)),
          kW = kS && fy(kN)?.[v1(0x78d)];
        ((kV || kW) &&
          ((kQ = 0x1),
          eh[v1(0x13f2)](() => {
            const v2 = v1;
            (this["dbeEntity"] instanceof gj &&
              this[v2(0x314)][v2(0x18a5)](),
              kW &&
                kN[v2(0x651)] &&
                (kN[v2(0x102a)][v2(0x16c)](v2(0x128e), kN[v2(0x430)]),
                kN[v2(0x1596)]()));
          })),
          kV || this[v1(0xf08)]());
      }
      this[v1(0x1f7)](kQ);
    }
    [lI(0x160b)](kM) {
      const v3 = lI;
      let {
          attributes: kN,
          ki: kO,
          masteries: kQ,
          skills: kR,
        } = this[v3(0x314)],
        kS = kR[v3(0x1891)]();
      for (let kV of kS)
        kV[v3(0x1710)] &&
          (kV[v3(0x185f)] === v3(0x13ea) &&
            (kO[v3(0x105f)] >= kV[v3(0x1289)]
              ? kO[v3(0x111c)](kV[v3(0x1289)])
              : kV[v3(0xf13)]()),
          kV[v3(0x15ee)] &&
            kV["masteryOptions"][
              v3(0x1258)
            ] === v3(0x13ea) &&
            (kQ["getMastery"](kV["id"])?.[
              v3(0x113b)
            ](0x1),
            kN["updateStats"]()));
      let kT = kN[v3(0x461)][v3(0x740)](v3(0x10cb))?.[v3(0x168a)] || 0x1;
      return kM - kM / kT;
    }
    ["onValueChanged"]() {
      const v4 = lI;
      this[v4(0x4e8)]();
    }
    [lI(0xadc)](kM) {
      const v5 = lI;
      let kN =
          this[v5(0x314)][v5(0x183f)]["stats"][v5(0x740)](
            "regen_rate",
          )?.[v5(0x168a)] ?? 0x1,
        kO =
          Math[v5(0xdb2)](
            0x1,
            (this["maxValue"] * kM) / 0x64,
          ) * kN;
      this[v5(0x8f5)](kO);
    }
    [lI(0x4a4)]() {
      const v6 = lI;
      this["currentValue"] <
        this[v6(0x1e3)] &&
        !this[v6(0x314)][v6(0x183f)][v6(0x10f4)][
          "hasModifier"
        ](v6(0x121a)) &&
        this[v6(0xadc)](0x2);
    }
    [lI(0x4e8)]() {
      const v7 = lI;
      if (this[v7(0x314)] instanceof gj) {
        let kM = Math["floor"](
            this["currentValue"],
          ),
          kN = Math[v7(0x1498)](this["maxValue"]),
          kO = Math[v7(0x1498)]((kM * 0x32) / kN);
        (this["dbeEntity"][v7(0x415)][
          "updateSubtitle"
        ](
          v7(0x14cd),
          "\u00a7r" +
            kM +
            "/" +
            kN +
            v7(0x833) +
            aN[v7(0x14d0)](this[v7(0x314)][v7(0x183f)][v7(0x622)]),
        ),
          this[v7(0x314)][v7(0x415)][v7(0xa01)](v7(0xba1), kO));
      }
    }
    [lI(0xf08)]() {
      const v8 = lI;
      (this[v8(0xf12)][v8(0xcde)]((kM, kN) => {
        const v9 = v8;
        if (kN[v9(0x651)]) {
          let { zLevel: kO } = gk(kN),
            kQ = Math[v9(0x1498)](
              Math["min"](kM, this[v9(0x1e3)]) *
                ef[
                  "REWARD_MODIFIERS"
                ][v9(0x691)],
            );
          kO[v9(0x2f3)](kQ);
        }
      }),
        this[v8(0xf12)][v8(0xad4)]());
    }
    [lI(0xfae)]() {
      const vb = lI;
      if (this[vb(0x314)] instanceof gj) {
        let {
            masteries: kM,
            skills: kN,
            transformations: kO,
          } = this[vb(0x314)],
          kQ = kM["getMastery"](
            kO[vb(0xf93)]["id"],
          );
        if (
          kQ &&
          !kN["isSkillActive"](
            "kaioken",
          )
        ) {
          let kR = kQ[vb(0xc96)] + ef[vb(0x3b4)][vb(0x50e)];
          kQ[vb(0x14c4)](kR);
        }
      }
    }
  };
import { ki_colors_data as ep } from "./data/ki_colors_data.js";
import { system as eq } from "@minecraft/server";
import { CONFIG as eu } from "./config/config.js";
var ev = class extends dN {
    ["skillState"];
    constructor(kM, kN, kO, kQ) {
      (super(kM, kN, kO, kQ),
        (this["skillState"] = {
          "currentIndex": 0x0,
          "enabled": !0x1,
          ...kO,
        }));
    }
    get [lI(0x1710)]() {
      const vc = lI;
      return (
        this[vc(0x54d)]["currentIndex"] >
        0x0
      );
    }
    get ["currentMultiplier"]() {
      const vf = lI;
      return eu[vf(0x8cb)][
        this["skillState"][vf(0xe18)] - 0x1
      ];
    }
    [lI(0xf13)]() {
      const vg = lI;
      ((this["skillState"][vg(0xe18)] = 0x0),
        this["updateState"]());
    }
    [lI(0x785)]() {
      const vh = lI;
      return this[vh(0x1710)]
        ? {
            "translate": vh(0x111f),
            "with": ["" + this[vh(0x54e)]],
          }
        : {
            "rawtext": [
              {
                "translate":
                  vh(0x155e) + this["id"],
              },
              { "text": " " },
              { "translate": vh(0x100f) },
            ],
          };
    }
    [lI(0x659)]() {
      const vj = lI;
      ((this[vj(0x54d)][vj(0xe18)] =
        ++this[vj(0x54d)][vj(0xe18)] %
        (Math[vj(0x1f5)](
          eu["KAIOKEN_TIMES"][vj(0x6e9)],
          this[vj(0x270)] + 0x1,
        ) +
          0x1)),
        this["skillState"][vj(0xe18)] > 0x0
          ? (this[vj(0x314)][vj(0xf95)][vj(0x102a)][vj(0xf02)](
              "dbe:kaioken_sphere",
              this["dbeEntity"][
                "entity"
              ][vj(0x430)],
            ),
            this[vj(0xecc)]())
          : this[vj(0xf13)](),
        this[vj(0x314)] instanceof gj &&
          this[vj(0x314)][vj(0x193c)][
            "sendMessage"
          ]([{ "text": "\u00a76" }, this[vj(0x785)]()]));
    }
    ["updateState"]() {
      const vk = lI;
      (this[vk(0xe0a)] &&
        this[vk(0x314)] instanceof gj &&
        this[vk(0x314)][vk(0x193c)][
          "setProperty"
        ](this[vk(0xe0a)], this[vk(0x1710)]),
        this[vk(0x1710)]
          ? this[vk(0x314)][vk(0x183f)][vk(0x10f4)][vk(0xc6d)](vk(0x121a))
          : this[vk(0x314)][vk(0x183f)][vk(0x10f4)][vk(0x4ee)](vk(0x121a)),
        this[vk(0x813)]());
    }
  },
  ew = class extends ej {
    constructor(kM) {
      const vp = lI;
      (super("ki", kM[vp(0x6b3)]),
        (this[vp(0x314)] = kM),
        ((this[
          "currentAuraProperties"
        ] = kM[vp(0x6b3)][vp(0x2f2)](vp(0x16b3)) || void 0x0),
        this[vp(0x5ea)](),
        this[vp(0x151e)]()));
    }
    [lI(0x760)];
    get [lI(0xa1c)]() {
      const vq = lI;
      return this[vq(0x314)] instanceof gj &&
        this["dbeEntity"][vq(0x193c)][vq(0x16f3)]
        ? !0x0
        : this[vq(0x314)][vq(0x15e7)][vq(0x1045)](vq(0x907));
    }
    get ["defaultKiColor"]() {
      const vu = lI;
      return this[vu(0x314)][vu(0xe3f)][vu(0x18b4)]("ki");
    }
    get [lI(0x66a)]() {
      const vv = lI;
      return (this[vv(0x105f)] * 0x64) / this[vv(0x1e3)];
    }
    get [lI(0x1e3)]() {
      const vw = lI;
      let { stats: kM } =
        this[vw(0x314)]["attributes"];
      return (
        kM["getStat"](vw(0x93a))?.[vw(0x168a)] ?? 0x64
      );
    }
    get [lI(0x1411)]() {
      return 0x0;
    }
    [lI(0xa8b)]() {
      const vx = lI;
      let kM = this[vx(0x314)]["skills"]
          [vx(0x1778)](vx(0x17ff))
          [vx(0xc5e)](({ isEnabled: kO }) => kO),
        kN;
      for (let { auraProperties: kO, id: kQ } of kM)
        if (kO) {
          if (
            kQ === "legendary" &&
            this[vx(0x760)]
          ) {
            let { currentTransformation: kR } = this[vx(0x314)][vx(0x3a6)];
            if (!(kR[vx(0x1898)]?.[vx(0x175f)] ?? !0x1)) continue;
          }
          kN = kO;
          break;
        }
      return (
        kN ||
        this[
          "currentAuraProperties"
        ]
      );
    }
    ["getCurrentKiColor"]() {
      const vy = lI;
      return this[vy(0xa8b)]()?.[vy(0x635)] ?? this[vy(0x5ad)]();
    }
    [lI(0x5ad)]() {
      const vz = lI;
      return this[vz(0xc3d)] ?? ep["blue"];
    }
    [lI(0x15c0)]() {
      const vA = lI;
      (this[vA(0x4e8)](),
        this["currentValue"] <= 0x0 &&
          this[vA(0x1308)]());
    }
    ["setCurrentAura"](kM) {
      const vB = lI;
      if (
        (kM
          ? this[vB(0x314)][vB(0x6b3)][vB(0xa01)](vB(0x16b3), kM)
          : this[vB(0x314)][vB(0x6b3)][vB(0x474)](vB(0x16b3)),
        this[vB(0x314)] instanceof gj)
      ) {
        let kN = kM?.["soundIndex"],
          kO = kM?.[vB(0x180e)];
        (this[vB(0x314)]["player"][
          "setProperty"
        ](vB(0x5ec), kN || 0x0),
          this[vB(0x314)][vB(0x193c)][
            "setProperty"
          ](
            "dbe:aura_type",
            kO || "normal",
          ));
      }
      ((this[vB(0x760)] = kM), this[vB(0x5ea)]());
    }
    [lI(0x16cd)](kM) {
      const vC = lI;
      (this[vC(0x314)][vC(0xe3f)][vC(0x160f)]("ki", kM),
        this["updateAuraColor"]());
    }
    [lI(0x5ea)]() {
      const vD = lI;
      eq[vD(0x13f2)](() => {
        const vE = vD;
        let kM = this[vE(0x189c)]();
        this["dbeEntity"][
          "colors"
        ]["setColorProperty"](
          0x0,
          kM,
        );
      });
    }
    [lI(0x4e8)]() {
      const vF = lI;
      if (this[vF(0x314)] instanceof gj) {
        let kM = Math[vF(0x1498)](this[vF(0x105f)]),
          kN = Math[vF(0x1498)](this[vF(0x1e3)]),
          kO = Math[vF(0x1498)]((kM * 0x32) / kN),
          kQ =
            this[vF(0xa8b)]()?.["kiBarColor"] ||
            vF(0x149d);
        (this["dbeEntity"][vF(0x415)][vF(0xd7a)](
          vF(0x558),
          "\u00a7r" + kM + "/" + kN,
        ),
          this[vF(0x314)][vF(0x415)][vF(0xa01)](vF(0x74c), kO),
          this[vF(0x314)][vF(0x415)][vF(0xa01)](
            "ki_bar_color",
            kQ,
          ));
      }
    }
    [lI(0x111a)]() {
      const vG = lI;
      let kM = this[vG(0x314)][vG(0x15e7)][vG(0x143f)](
        "kaioken",
      );
      if (kM instanceof ev && kM[vG(0x1710)]) {
        let { health: kN } = this[vG(0x314)],
          { currentMultiplier: kO } = kM;
        kN[vG(0xf7e)](kO);
      }
    }
    [lI(0x1789)]() {
      const vH = lI;
      if (this[vH(0x105f)]) {
        let kM = this["dbeEntity"][vH(0x183f)][
          vH(0x461)
        ][vH(0x740)](vH(0xc20));
        if (kM) {
          let kN = kM["value"];
          kN && this[vH(0x111c)](kN);
        }
      }
    }
    [lI(0x151e)]() {
      const vI = lI;
      let kM = this[vI(0x314)];
      kM instanceof gj &&
        kM[vI(0x230)](() => {
          const vJ = vI;
          if (!kM[vJ(0xb5c)]) {
            if (
              Math[vJ(0xa6b)]() < 0.25 &&
              this[vJ(0xa1c)] &&
              kM[vJ(0x3a6)][
                "currentTransformation"
              ][vJ(0x1898)]?.["sparks"]
            ) {
              let { dimension: kN, location: kO } =
                kM["player"];
              (kN[vJ(0xf02)](vJ(0x789), kO),
                kN[vJ(0x16c)](vJ(0x1848), kO, {
                  "volume": 0.15,
                }));
            }
            if (kM[vJ(0x193c)][vJ(0x16f3)]) {
              let kQ = Math[vJ(0xdb2)](this[vJ(0x1e3)] / 0x19, 0x1);
              this[vJ(0x8f5)](kQ);
            }
            kM[vJ(0x11ba)] && (this[vJ(0x111a)](), this[vJ(0x1789)]());
          }
        }, 0x5);
    }
    [lI(0x1308)]() {
      const vK = lI;
      let { skills: kM, transformations: kN } = this[vK(0x314)];
      kN[vK(0x9e1)]() && kN["untransform"]();
      for (let kO of kM[vK(0x1891)]())
        kO[vK(0x1710)] &&
          kO[vK(0x1289)] > 0x0 &&
          kO["disable"]();
    }
  };
import { CONFIG as ex } from "./config/config.js";
var ey = class extends ej {
  constructor(kM) {
    const vL = lI;
    (super(vL(0x33b), kM[vL(0x6b3)]),
      (this[vL(0x314)] = kM),
      ((this["cooldown"] =
        kM["cooldowns"][vL(0x27a)](
          "stamina",
        ) || kM[vL(0x2d8)][vL(0x1602)](vL(0x33b), ex[vL(0xfd9)][vL(0x1395)])),
      ex[vL(0xfd9)][vL(0x1070)] &&
        kM[vL(0x230)](() => {
          const vM = vL;
          this[vM(0x113e)] ||
            this[
              "restoreStaminaByPercent"
            ](0x2);
        }, 0x2)));
  }
  [lI(0x11bc)];
  get [lI(0x113e)]() {
    const vN = lI;
    return !this[vN(0x11bc)][vN(0x922)]();
  }
  get [lI(0x1e3)]() {
    const vO = lI;
    let { stats: kM } =
      this["dbeEntity"][vO(0x183f)];
    return kM["getStat"](vO(0x33b))?.[vO(0x168a)] ?? 0x0;
  }
  get [lI(0x1411)]() {
    return 0x0;
  }
  get [lI(0x14dd)]() {
    const vP = lI;
    return (this[vP(0x105f)] * 0x64) / this[vP(0x1e3)];
  }
  [lI(0x15c0)]() {
    const vQ = lI;
    this[vQ(0x4e8)]();
  }
  [lI(0x111c)](kM) {
    const vR = lI;
    (this[vR(0x314)] instanceof gj && !this[vR(0x314)][vR(0x11ba)]) ||
      !ex["STAMINA"][vR(0x1070)] ||
      this[vR(0x314)][vR(0x689)] ||
      (this[vR(0x1f7)](this[vR(0x105f)] - kM),
      this[vR(0x314)][vR(0x2d8)][vR(0x1602)](
        vR(0x33b),
        ex[vR(0xfd9)][vR(0x1395)],
      ));
  }
  ["restoreStaminaByPercent"](
    kM,
  ) {
    const vS = lI;
    let kN = this[vS(0x1e3)] * (kM / 0x64);
    this["addCurrent"](kN);
  }
  [lI(0x4e8)]() {
    const vT = lI;
    if (this["dbeEntity"] instanceof gj) {
      let kM = Math["floor"](
        (this[vT(0x105f)] * 0x32) / this[vT(0x1e3)],
      );
      this[vT(0x314)][vT(0x415)][vT(0xa01)](vT(0x16c1), kM);
    }
  }
};
import { system as ez } from "@minecraft/server";
import { races_data as eA } from "./data/races_data.js";
import { global_transformations_data as eB } from "./data/global_transformations_data.js";
import {
  EquipmentSlot as eC,
  system as eD,
} from "@minecraft/server";
import {
  EntityDamageCause as eE,
  system as eF,
} from "@minecraft/server";
var eG = class extends dN {
    [lI(0x54d)];
    constructor(kM, kN, kO, kQ) {
      (super(kM, kN, kO, kQ),
        (this["skillState"] = {
          "enabled": !0x1,
          "isComplete": !0x1,
          ...kO,
        }));
    }
    ["disable"]() {
      const vU = lI;
      ((this[vU(0x54d)][vU(0x129c)] = !0x1),
        (this["skillState"][vU(0xcda)] = !0x1),
        this[vU(0xecc)]());
    }
    [lI(0x673)]() {
      const vV = lI;
      if (this["dbeEntity"] instanceof gj) {
        let { concentrationBar: kM } = this[vV(0x314)];
        (kM[vV(0x1888)](0x1),
          kM["onIncrease"]((kN) => {
            const vW = vV;
            let kO =
              this[vW(0x314)]["entity"][
                "getVelocity"
              ]();
            (k[vW(0x7b6)](kO) && kM[vW(0x146f)](),
              kN >= 0x64 &&
                ((this[vW(0x54d)][vW(0x129c)] = !0x0),
                (this[vW(0x54d)]["isComplete"] =
                  this[vW(0x15b4)] === 0x2),
                this["updateState"](),
                kM[vW(0x146f)]()));
          }));
      }
    }
    [lI(0xecc)]() {
      const vX = lI;
      (this[vX(0x314)][vX(0xf95)][
        "setProperty"
      ](
        "dbe:ultra_instinct",
        this[vX(0x54d)]["enabled"]
          ? this[vX(0x54d)][vX(0xcda)]
            ? 0x2
            : 0x1
          : 0x0,
      ),
        this[vX(0x813)]());
    }
  },
  eH = class {
    constructor(kM, kN) {
      const vY = lI;
      ((this[vY(0x314)] = kM),
        (this[vY(0x26e)] = kN),
        this[vY(0x17f)] ||
          this["dbeEntity"][
            "masteries"
          ][vY(0x177c)](this["id"]));
    }
    get [lI(0x1898)]() {
      const vZ = lI;
      return this[
        "transformationData"
      ][vZ(0x1898)];
    }
    get [lI(0x14a9)]() {
      const w0 = lI;
      return this[w0(0x26e)][w0(0x14a9)] ?? w0(0xe13);
    }
    get [lI(0x1304)]() {
      const w1 = lI;
      return this[w1(0x26e)][w1(0x1304)] ?? {};
    }
    get [lI(0x1805)]() {
      const w2 = lI;
      return cv[w2(0x4c7)](
        this["requirements"],
        this[w2(0x314)],
      );
    }
    get [lI(0x109d)]() {
      const w3 = lI;
      return (
        this[
          "transformationData"
        ][w3(0x109d)] ?? !0x0
      );
    }
    get [lI(0x17f)]() {
      return this["id"] === "base";
    }
    get [lI(0x15c1)]() {
      const w4 = lI;
      return this[w4(0x32b)][w4(0x608)](w4(0x13c2));
    }
    get ["id"]() {
      const w5 = lI;
      return this[w5(0x26e)]["id"];
    }
    get [lI(0x1289)]() {
      const w6 = lI;
      return this[w6(0x26e)][w6(0x1289)] ?? 0x1;
    }
    get [lI(0x117e)]() {
      const w7 = lI;
      return (
        this[
          "transformationData"
        ][w7(0x117e)] ?? {}
      );
    }
    get [lI(0xa4b)]() {
      const w8 = lI;
      return (
        this[
          "transformationData"
        ][w8(0xa4b)] ?? {}
      );
    }
    get [lI(0x12f1)]() {
      const w9 = lI;
      return (
        this[
          "transformationData"
        ][w9(0x12f1)] ?? !0x1
      );
    }
    get [lI(0x32b)]() {
      const wb = lI;
      return this[wb(0x26e)][wb(0x32b)] || [];
    }
    [lI(0x215)]() {
      const wc = lI;
      let { transformations: kM, skills: kN, attributes: kO } = this[wc(0x314)],
        { currentTransformation: kQ } = kM;
      if (
        (this["dbeEntity"] instanceof gj &&
          (this[wc(0x314)]["player"][wc(0x36a)](
            wc(0x7cc),
            this[wc(0x14a9)],
          ),
          kQ[wc(0x12f1)] &&
            this[wc(0x314)][wc(0x23b)][wc(0x11dd)](kQ["id"])),
        this[wc(0x15c1)])
      ) {
        let kS = kN[wc(0x143f)](wc(0x1444));
        kS instanceof eG && kS[wc(0xf13)]();
      }
      let kR =
        kM[
          "getTransformationOrder"
        ](this);
      (kM[wc(0xc3a)](kR),
        kO["updateStats"](),
        this[wc(0x314)][wc(0xe3f)][
          "updateColorOverrides"
        ](),
        this[wc(0x106b)]());
    }
    ["transform"]() {
      const wf = lI;
      if (this[wf(0x314)] instanceof gj) {
        let { isFused: kM, transformations: kN } = this[wf(0x314)],
          { currentTransformation: kO } = kN;
        if (
          ((this[wf(0x314)][wf(0x109d)] = !kM && this[wf(0x109d)]),
          kO[wf(0x15c1)])
        ) {
          let { camera: kQ } = this[wf(0x314)][wf(0x193c)];
          eF["run"](() => kQ["clear"]());
        }
      }
      (this[
        "applyTransformation"
      ](),
        this[
          "applyTransformationEffects"
        ]());
    }
    ["applyTransformationEffects"]() {
      const wg = lI;
      let { dimension: kM, location: kN } = this[wg(0x314)][wg(0xf95)];
      this[wg(0x17f)]
        ? kM[wg(0x16c)](wg(0x1921), kN)
        : (kM[wg(0x16c)](
            "common.transform",
            kN,
          ),
          this[wg(0x314)][wg(0xf95)][wg(0x1733)](wg(0x465)),
          this[wg(0x314)] instanceof gj &&
            this[wg(0x314)][wg(0x193c)][wg(0x1261)](
              "camerashake add @s 0.1 0.4 rotational",
            ));
    }
    ["updateAura"]() {
      const wh = lI;
      let { ki: kM } = this[wh(0x314)];
      this[wh(0x17f)]
        ? kM[wh(0xf17)](void 0x0)
        : kM[wh(0xf17)](this[wh(0x1898)]);
    }
  };
function eI(kM) {
  const wj = lI;
  let { combo: kN, entity: kO } = kM,
    kQ =
      kO["getViewDirection"](),
    kR = k["add"](kO[wj(0x430)], kQ),
    kS = {
      "x": 0x0,
      "y": kO["getAABB"]()[wj(0xf2b)]["y"],
      "z": 0x0,
    },
    kT = k["add"](kR, kS),
    kV = b5[wj(0x1e7)](kO[wj(0x102a)], kT, 0x2 * kS["y"], 0x1, {
      "damagingEntity": kO,
      "cause":
        eE["entityAttack"],
    });
  kN[wj(0x185a)](kV);
}
function eJ(kM) {
  const wk = lI;
  let kN = [];
  for (let kO of kM) {
    if (typeof kO != wk(0xc85)) {
      kN[wk(0xfef)](kO);
      continue;
    }
    let kQ = eB[wk(0x485)]((kR) => kR["id"] === kO);
    kQ && kN[wk(0xfef)](kQ);
  }
  return kN;
}
var eK = class {
  constructor(kM, kN) {
    const wm = lI;
    ((this[wm(0x314)] = kM),
      (this[wm(0x626)] = kN),
      (this[wm(0x10c6)] =
        Number(
          this[wm(0x314)]["entity"][wm(0x10c1)](wm(0xd8e)),
        ) || 0x0));
  }
  [lI(0x4ab)] = new Map();
  [lI(0x13df)] = new Set();
  [lI(0x14ee)] = new Set();
  ["currentTransformationIndex"] = 0x0;
  [lI(0x397)] = lI(0x16cf);
  get [lI(0xf93)]() {
    const wp = lI;
    return this[wp(0x1015)](this[wp(0x10c6)]);
  }
  get ["selectedTransformation"]() {
    const wq = lI;
    return this[wq(0x172e)](this[wq(0x397)]) ?? this[wq(0xf93)];
  }
  get ["transformationsData"]() {
    const wu = lI;
    let { race: kM } = this[wu(0x314)],
      kN = kM?.[wu(0x6ab)] || [],
      kO = this[wu(0x626)]?.[wu(0x3a6)] || [],
      kQ = [...kN, ...kO];
    return eJ(kQ);
  }
  ["checkCurrentTransformation"]() {
    const wv = lI;
    let { transformations: kM } = this["dbeEntity"],
      { currentTransformation: kN } = kM;
    kN[wv(0x15c1)] && this[wv(0x5fe)]();
  }
  [lI(0x1375)]() {
    const ww = lI;
    (this[ww(0x4ab)]["clear"](),
      this[ww(0x13df)][ww(0xad4)](),
      this[
        "unlockedTransformationIds"
      ][ww(0xad4)](),
      this["dbeEntity"][ww(0x6b3)][
        "delete"
      ](ww(0xdb5)),
      this[ww(0x164f)](),
      this[ww(0x10eb)]()[ww(0x215)]());
  }
  [lI(0x152d)]() {
    const wx = lI;
    return [...this[wx(0x4ab)]["values"]()];
  }
  [lI(0x189f)]() {
    const wy = lI;
    return this[
      "getAllTransformations"
    ]()["filter"](({ id: kM }) =>
      this[wy(0x13df)][wy(0x184f)](kM),
    );
  }
  [lI(0x10eb)]() {
    const wz = lI;
    return this[wz(0x172e)](wz(0x16cf)) ?? this[wz(0xadd)]();
  }
  ["getTransformationById"](
    kM,
  ) {
    const wA = lI;
    return this[wA(0x4ab)]["get"](kM);
  }
  [lI(0x1015)](kM) {
    const wB = lI;
    let kN = this[wB(0x152d)](),
      kO = i(kM, 0x0, kN[wB(0x6e9)] - 0x1);
    return kN[kO] ?? this[wB(0x10eb)]();
  }
  [lI(0x878)](kM) {
    const wC = lI;
    return this[wC(0x152d)]()[wC(0x11c6)](kM);
  }
  [lI(0x3eb)]() {
    const wD = lI;
    return this[
      "transformationsData"
    ][wD(0xc5e)]((kM) => {
      const wE = wD;
      if (this[wE(0x11e9)](kM["id"])) return !0x1;
      let kN = kM[wE(0xa4b)];
      return !kN ||
        !kN[wE(0x9a0)] ||
        (this[wE(0x314)] instanceof gj &&
          this["dbeEntity"][wE(0x9a0)][wE(0x730)] >=
            kN[wE(0x9a0)])
        ? !0x1
        : cv["check"](
            { ...kN, "zLevel": 0x0 },
            this["dbeEntity"],
          );
    });
  }
  [lI(0x11e9)](kM) {
    const wF = lI;
    let kN = this[wF(0x172e)](kM);
    return kN ? kN[wF(0x1805)] : !0x1;
  }
  ["isTransformed"]() {
    return !this[
      "currentTransformation"
    ]["isBase"];
  }
  ["setAvailableTransformations"](
    kM,
  ) {
    const wG = lI;
    this[
      "availableTransformationIds"
    ][wG(0xad4)]();
    for (let kN of kM) this[wG(0x13df)][wG(0x5bc)](kN);
  }
  [lI(0xc3a)](kM) {
    const wH = lI;
    try {
      ((this[
        "currentTransformationIndex"
      ] = kM),
        this[wH(0x314)]["entity"][
          "setProperty"
        ](
          "dbe:transformation",
          this[
            "currentTransformationIndex"
          ],
        ));
    } catch {}
  }
  [lI(0xbbc)]() {
    const wI = lI;
    if ((this[wI(0x164f)](), this[wI(0x314)] instanceof gj)) {
      let { dbeEntity: kM } = this;
      kM[wI(0x230)](() => {
        const wJ = wI;
        if (kM[wJ(0xb5c)]) return;
        let kN =
          aM[wJ(0xa2f)](
            kM[wJ(0x193c)],
            eC["Mainhand"],
          )?.[wJ(0x1350)] === wJ(0x34d);
        (this[
          "checkCurrentTransformation"
        ](),
          kM[wJ(0x193c)][wJ(0x16f3)] && kN && this[wJ(0x10a9)]());
      });
    }
  }
  [lI(0x1742)]() {
    const wK = lI;
    let kM = this[wK(0x10eb)]();
    this[
      "currentTransformation"
    ] !== kM && kM[wK(0x12ed)]();
  }
  [lI(0x5db)]() {
    const wL = lI;
    if (
      !(
        this[wL(0x314)] instanceof gj &&
        !this[wL(0x314)][
          "hasInitialized"
        ]
      )
    )
      for (let kM of this[wL(0x152d)]()) {
        let kN = this[wL(0x11e9)](kM["id"]),
          kO = this[wL(0x13df)][wL(0x184f)](kM["id"]);
        (kN &&
          !kO &&
          (this[wL(0x13df)][wL(0x5bc)](kM["id"]),
          !kM["isBase"] &&
            !this[wL(0x14ee)][wL(0x184f)](kM["id"]) &&
            (this[wL(0xbbf)](kM["id"]),
            bH["dispatch"](wL(0x187e), {
              "dbeEntity": this[wL(0x314)],
              "transformation": kM,
            }))),
          !kN &&
            kO &&
            (this[
              "availableTransformationIds"
            ][wL(0x474)](kM["id"]),
            kM === this[wL(0xf93)] && this[wL(0x1742)]()));
      }
  }
  [lI(0x1660)](kM) {
    const wM = lI;
    if (!this[wM(0x4ab)][wM(0x184f)](kM["id"])) {
      let kN = new eH(this[wM(0x314)], kM);
      this[wM(0x4ab)]["set"](kM["id"], kN);
    }
  }
  [lI(0xadd)]() {
    const wN = lI;
    return (
      this[wN(0x4ab)][wN(0x184f)]("base") ||
        this[wN(0x1660)]({
          "id": wN(0x16cf),
          "kiDrain": 0x0,
        }),
      this[wN(0x4ab)][wN(0x2f2)](wN(0x16cf))
    );
  }
  [lI(0x18b5)]() {
    const wO = lI;
    if (
      this[wO(0x314)][wO(0x3a6)][
        "selectedTransformation"
      ]["isOozaru"]
    ) {
      let { dimension: kM, location: kN } =
        this["dbeEntity"][
          "entity"
        ];
      (kM[wO(0x16c)](
        "common.looking_full_moon",
        kN,
      ),
        aM["applyCameraShake"](
          this[wO(0x314)][wO(0xf95)],
          0.2,
          0x1,
        ));
    }
  }
  ["initializeTransformations"]() {
    const wP = lI;
    let kM = this[wP(0x314)][wP(0x6b3)][wP(0x2f2)](wP(0xdb5)) ?? [];
    ((this[wP(0x14ee)] = new Set(kM)), this[wP(0xadd)]());
    for (let kN of this[wP(0x6ab)]) this[wP(0x1660)](kN);
    this[
      "selectedTransformationId"
    ] = this[wP(0xf93)]["id"];
  }
  [lI(0xbbf)](kM) {
    const wQ = lI;
    if (!(this[wQ(0x314)] instanceof gj)) return;
    let { player: kN, race: kO } = this["dbeEntity"];
    (this[
      "unlockedTransformationIds"
    ][wQ(0x5bc)](kM),
      this[wQ(0x314)][wQ(0x6b3)]["set"](
        "unlocked_transformation_ids",
        [...this[wQ(0x14ee)]],
      ),
      eD[wQ(0x13f2)](() => {
        const wR = wQ;
        kN[wR(0xd77)]({
          "rawtext": [
            {
              "translate": wR(0xd9f),
              "with": {
                "rawtext": [
                  {
                    "translate":
                      kO["id"] + wR(0x172b) + kM,
                  },
                ],
              },
            },
          ],
        });
      }));
  }
  [lI(0x5fe)]() {
    const wS = lI;
    this["dbeEntity"] instanceof gj &&
      this[wS(0x314)][wS(0x193c)][wS(0x1261)](wS(0xa86));
  }
  async [lI(0x10a9)]() {
    const wT = lI;
    let { concentrationBar: kM, ki: kN } = this[wT(0x314)],
      { currentTransformation: kO, selectedTransformation: kQ } = this;
    if (
      !kM["isLoading"] &&
      kO["id"] !== kQ["id"] &&
      kQ[wT(0x1805)]
    ) {
      if (kQ["isBase"]) {
        this[wT(0x1742)]();
        return;
      }
      if (kN["currentValue"] >= 0x14) {
        let kR =
          this[wT(0x314)][wT(0xb70)][wT(0xac1)](kQ["id"])?.[
            "masteryMultiplier"
          ] || 0x1;
        (kM[wT(0x1888)](2.5 * kR),
          kM[wT(0x15d5)]((kS) => {
            const wU = wT;
            ((kS === 0x19 || kS === 0x4b) && this[wU(0x18b5)](),
              this[wU(0x314)]["entity"][wU(0x16f3)] ||
                (kS >= 0x64 && kQ[wU(0x12ed)](), kM[wU(0x146f)]()));
          }));
      }
    }
  }
};
bH["on"](
  "entity_died",
  ({ dbeEntity: kM }) => {
    const wV = lI;
    kM && kM[wV(0x3a6)][wV(0x1742)]();
  },
);
var eL = class extends Error {
    constructor(kM) {
      const wW = lI;
      (super(
        "Ra\u00e7a inv\u00e1lida: " + kM,
      ),
        (this[wW(0x6c0)] = wW(0xbe0)));
    }
  },
  eM = class {
    constructor(kM) {
      const wX = lI;
      this[wX(0x12d9)] = kM;
    }
    get ["id"]() {
      return this["typeName"];
    }
    ["getData"]() {
      const wY = lI;
      return eA[wY(0x485)](({ id: kM }) => kM === this[wY(0x12d9)]);
    }
  },
  eN = class {
    static [lI(0x130d)] = new Map();
    static [lI(0xee6)]() {
      const wZ = lI;
      return (
        this["raceTypesCache"][
          wZ(0x7d6)
        ] ||
          eA[wZ(0x186b)](({ id: kM }) =>
            this[wZ(0x130d)]["set"](kM, new eM(kM)),
          ),
        [...this[wZ(0x130d)][wZ(0x4f0)]()]
      );
    }
    static ["getAvailableRaces"]() {
      const x0 = lI;
      return this[x0(0xee6)]()["filter"](
        (kM) => kM[x0(0x1842)]()?.[x0(0x394)] !== !0x0,
      );
    }
    static [lI(0x2f2)](kM) {
      const x1 = lI;
      return this[x1(0xee6)]()[x1(0x485)](({ id: kN }) => kN === kM);
    }
    static [lI(0xe9f)](kM) {
      const x2 = lI;
      return this[x2(0xee6)]()[kM];
    }
    static [lI(0xddb)](kM) {
      const x3 = lI;
      let kN = this[x3(0x2f2)](kM);
      return kN ? this[x3(0xee6)]()[x3(0x11c6)](kN) : void 0x0;
    }
  },
  eO = class {
    constructor(kM) {
      const x4 = lI;
      this[x4(0x1871)] = kM;
    }
    get [lI(0x120c)]() {
      const x5 = lI;
      return this[x5(0x1871)][x5(0x120c)] || {};
    }
    get [lI(0xbe5)]() {
      const x6 = lI;
      let kM = this[x6(0x1871)][x6(0x1203)]?.[x6(0x7a3)],
        kN = {};
      for (let kO in kM) {
        let kQ = kM[kO];
        kQ[x6(0x180e)] === x6(0x635) &&
          (kN[kQ[x6(0x941)]] = kQ[x6(0x103d)][0x0]);
      }
      return kN;
    }
    get [lI(0x1284)]() {
      const x7 = lI;
      return (
        this[x7(0x1871)][
          "defaultSkills"
        ] ?? []
      );
    }
    get ["id"]() {
      const x8 = lI;
      return this[x8(0x1871)]["id"];
    }
    get ["modifierIds"]() {
      const x9 = lI;
      return this[x9(0x1871)][x9(0x10f4)] ?? [];
    }
    get ["multipliers"]() {
      const xb = lI;
      return this[xb(0x1871)][xb(0x117e)];
    }
    get [lI(0x1491)]() {
      const xc = lI;
      return this[xc(0x1871)]["regenRate"];
    }
    get [lI(0x6ab)]() {
      const xf = lI;
      return eJ(
        this[xf(0x1871)][
          "transformations"
        ],
      );
    }
  },
  eP = class {
    constructor(kM) {
      const xg = lI;
      ((this[xg(0x314)] = kM),
        (this[xg(0xe3f)] = kM[xg(0x6b3)][xg(0x2f2)](xg(0xe3f)) ?? {}));
    }
    ["colors"];
    get [lI(0x120c)]() {
      const xh = lI;
      if (this[xh(0x314)] instanceof gj) {
        let { raceIndex: kM } = this[xh(0x314)][xh(0x1027)];
        return (
          eN["getByIndex"](kM)[xh(0x1842)]()?.[
            xh(0x120c)
          ] || {}
        );
      }
      return this[xh(0x314)][xh(0x12ae)]?.[xh(0x120c)] || {};
    }
    ["getColorIndex"](kM) {
      const xj = lI;
      let kN =
        this[xj(0x314)][xj(0x12ae)]?.[
          "colorIndexes"
        ];
      if (kN)
        return (
          this[xj(0x314)] instanceof gj &&
            !this[xj(0x314)][
              "hasInitialized"
            ] &&
            (kN =
              eN[xj(0xe9f)](
                this[xj(0x314)][xj(0x1027)][
                  "raceIndex"
                ],
              )[xj(0x1842)]()?.[xj(0x120c)] || {}),
          kN[kM]
        );
    }
    [lI(0x18b4)](kM) {
      const xk = lI;
      return this[xk(0xe3f)][kM];
    }
    ["resetAllColors"]() {
      const xm = lI;
      ((this[xm(0xe3f)] = {}),
        this["dbeEntity"][xm(0x6b3)][xm(0xa01)](
          xm(0xe3f),
          this[xm(0xe3f)],
        ));
    }
    ["setColorProperty"](
      kM,
      kN,
      kO = "dbe:color",
    ) {
      const xp = lI;
      let kQ = aH[xp(0x3b6)](kN),
        kR = (kT) => i(Math[xp(0x1498)](kT * 0xff) + 0x64, 0x64, 0x163),
        kS = +(
          "" +
          kR(kQ[xp(0x16f5)]) +
          kR(kQ[xp(0xa7d)]) +
          kR(kQ[xp(0x149d)])
        );
      ez[xp(0x13f2)](() => {
        const xq = xp;
        try {
          this[xq(0x314)][xq(0xf95)][xq(0x36a)](kO + "_" + kM, kS);
        } catch {}
      });
    }
    [lI(0x160f)](kM, kN) {
      const xu = lI;
      (kN ? (this[xu(0xe3f)][kM] = kN) : delete this[xu(0xe3f)][kM],
        this[xu(0x314)]["data"][xu(0xa01)](
          xu(0xe3f),
          this[xu(0xe3f)],
        ),
        this[xu(0x2ac)]());
    }
    [lI(0x2ac)]() {
      const xv = lI;
      let { skills: kM, transformations: kN } = this[xv(0x314)],
        { currentTransformation: kO } = kN,
        { colorOverrides: kQ } = kO,
        kR = [xv(0x721), xv(0x6e0), "hair", xv(0x1738)],
        kS = kM[xv(0x93b)](),
        { colorIndexes: kT } = this;
      for (let kV of kR) {
        if (!Object[xv(0xbd8)](kT, kV)) continue;
        let kW =
          kS[kV] ||
          kQ?.[kV] ||
          this["getDefaultColor"](
            kV,
          ) ||
          this[xv(0x314)][xv(0x12ae)]?.[xv(0xbe5)][kV];
        if (!kW) continue;
        let kY =
          this["getColorIndex"](kV);
        kY && this[xv(0xf58)](kY, kW);
      }
    }
  };
import { CONFIG as eQ } from "./config/config.js";
import { system as eR } from "@minecraft/server";
import { system as eS } from "@minecraft/server";
var eT = class {
    constructor(kM, kN, kO) {
      const xw = lI;
      ((this["id"] = kM),
        (this[xw(0x18e2)] = kN),
        (this["modifierData"] = kO));
    }
    get [lI(0xe0a)]() {
      const xx = lI;
      return this[xx(0xd15)]?.[xx(0xe0a)];
    }
    [lI(0x141d)](kM, kN) {
      const xy = lI;
      this[xy(0x18e2)](kM, {
        "get": (kO) => kN[kO] ?? 0x0,
        "multiply": (kO, kQ) => {
          kN[kO] = (kN[kO] ?? 0x0) * kQ;
        },
      });
    }
  },
  eU = class lz {
    constructor(kM, kN) {
      const xz = lI;
      ((this[xz(0x314)] = kM),
        (this[xz(0x183f)] = kN),
        (this[xz(0xd5b)] =
          kM[xz(0x6b3)]["get"](
            "modifiers",
          ) || []));
    }
    static ["modifiersMap"] = new Map();
    ["modifierIds"];
    [lI(0x117e)] = {};
    static ["registerModifier"](
      kM,
    ) {
      const xA = lI;
      this[xA(0x16d7)][xA(0xa01)](kM["id"], kM);
    }
    ["applyDefaultModifiers"]() {
      const xB = lI;
      (this[xB(0xc6d)](xB(0x12ae)),
        this[xB(0xc6d)](xB(0x15e7)),
        this[xB(0xc6d)](xB(0xb88)));
    }
    [lI(0x21f)]() {
      const xC = lI;
      if (this[xC(0x314)][xC(0x12ae)]) {
        for (let kM of this["dbeEntity"][xC(0x12ae)][
          "modifierIds"
        ])
          this[xC(0xc6d)](kM);
      }
    }
    ["getMultiplier"](kM) {
      const xD = lI;
      return this[xD(0x117e)][kM] ?? 0x1;
    }
    [lI(0x1691)]() {
      const xE = lI;
      let kM = this[xE(0x183f)][xE(0x18a2)](),
        kN = this[xE(0x183f)][xE(0x461)][xE(0x13d4)]();
      for (let { id: kO } of [...kM, ...kN])
        this["multipliers"][kO] = 0x1;
      for (let kQ of this[
        "getModifierIds"
      ]()) {
        let kR = lz[xE(0x16d7)][xE(0x2f2)](kQ);
        kR &&
          kR["applyModifier"](
            this[xE(0x314)],
            this[xE(0x117e)],
          );
      }
      for (let kS of kM) {
        let kT = this[xE(0x117e)][kS["id"]];
        kT &&
          kS[
            "setModifiedValue"
          ](kT * kS[xE(0x168a)]);
      }
      this[xE(0x183f)][xE(0x461)]["update"]();
    }
    [lI(0x1215)]() {
      const xF = lI;
      return this[xF(0xd5b)];
    }
    [lI(0x515)](kM) {
      const xG = lI;
      return this[xG(0xd5b)][xG(0x608)](kM);
    }
    [lI(0x3dc)]() {
      const xH = lI;
      for (let kM of this[xH(0xd5b)])
        this["removeModifier"](kM);
      this[xH(0x41a)]();
    }
    [lI(0x4ee)](kM) {
      const xI = lI;
      let kN = lz[xI(0x16d7)][xI(0x2f2)](kM);
      if (kN && this[xI(0xd5b)][xI(0x608)](kM)) {
        let kO = this[xI(0xd5b)][xI(0x11c6)](kM);
        (this["modifierIds"][xI(0xc95)](
          kO,
          0x1,
        ),
          this["dbeEntity"]["data"][
            xI(0xa01)
          ](
            "modifiers",
            this["modifierIds"],
          ),
          this[xI(0x183f)][xI(0x377)]());
        try {
          eS[xI(0x13f2)](() => {
            const xJ = xI;
            kN[xJ(0xe0a)] &&
              this[xJ(0x314)][xJ(0xf95)][xJ(0x36a)](
                kN["propertyId"],
                !0x1,
              );
          });
        } catch {}
      }
    }
    [lI(0xc6d)](kM) {
      const xK = lI;
      let kN =
        lz["modifiersMap"]["get"](
          kM,
        );
      kN &&
        (this[xK(0xd5b)]["includes"](kM) ||
          (this[xK(0xd5b)][xK(0xfef)](kM),
          this[xK(0x314)][xK(0x6b3)][xK(0xa01)](xK(0x10f4), this[xK(0xd5b)])),
        eS[xK(0x13f2)](() => {
          const xL = xK;
          let { propertyId: kO } = kN;
          if (kO)
            try {
              this[xL(0x314)][xL(0xf95)][xL(0x36a)](kO, !0x0);
            } catch {}
        }),
        this[xK(0x183f)][xK(0x377)]());
    }
  },
  eV = class {
    [lI(0x40e)] = new Map();
    [lI(0x1098)](kM) {
      const xM = lI;
      this[xM(0x40e)]["set"](kM["id"], kM);
    }
    [lI(0x740)](kM) {
      const xN = lI;
      return this[xN(0x40e)]["get"](kM);
    }
    ["getStats"]() {
      const xO = lI;
      return [...this[xO(0x40e)][xO(0x4f0)]()];
    }
    [lI(0x882)]() {
      const xP = lI;
      this["getStats"]()[xP(0xcde)]((kM) =>
        kM["update"](),
      );
    }
  },
  eW = [
    lI(0x1810),
    "dexterity",
    lI(0x1197),
    "strength",
    lI(0xdb8),
  ],
  eX = class {
    constructor(kM, kN, kO, kQ) {
      const xQ = lI;
      ((this[xQ(0x314)] = kM),
        (this["attributeId"] = kN),
        (this[xQ(0x182f)] = kO),
        ((this[xQ(0x1598)] = aN[xQ(0x7dd)](kQ, 0x1)),
        (this[xQ(0xf24)] = this[xQ(0x1598)])));
    }
    ["_value"];
    ["_modifiedValue"];
    get ["id"]() {
      const xR = lI;
      return this[xR(0xa20)];
    }
    get [lI(0x1e3)]() {
      const xS = lI;
      return eQ[xS(0x13ad)][this["id"]];
    }
    get [lI(0x12a2)]() {
      return this["_modifiedValue"];
    }
    get [lI(0x168a)]() {
      const xT = lI;
      return this[xT(0x1598)];
    }
    [lI(0x18e0)](kM) {
      const xU = lI;
      if (
        (this[xU(0x1782)](this[xU(0x1598)] + kM), this[xU(0x314)] instanceof gj)
      ) {
        let kN = Math["floor"](this[xU(0x168a)] % 0x3) + 0x1;
        this["dbeEntity"][xU(0x193c)][xU(0xd77)]({
          "translate":
            xU(0x1811) + this["id"] + xU(0x11ef) + kN,
          "with": ["" + kM],
        });
      }
    }
    ["getUpgradeCost"]() {
      const xV = lI;
      return (
        Math[xV(0x1498)](
          (this["value"] *
            eQ["ATTRIBUTE_COST"]) /
            0x64,
        ) + 0x1
      );
    }
    [lI(0x11e4)]() {
      const xW = lI;
      this[xW(0xf24)] = this[xW(0x1598)];
    }
    [lI(0x863)](kM) {
      const xX = lI;
      this[xX(0xf24)] = i(kM, 0x0, this["maxValue"]);
    }
    [lI(0x1782)](kM) {
      const xY = lI;
      ((this["_value"] = Math["floor"](
        i(kM, 0x0, this[xY(0x1e3)]),
      )),
        this[
          "attributeManager"
        ][xY(0x17fc)]());
    }
  },
  eY = class {
    constructor(kM) {
      const xZ = lI;
      ((this["dbeEntity"] = kM),
        ((this[
          "storedAttributes"
        ] = kM[xZ(0x6b3)][xZ(0x2f2)](xZ(0x183f)) || {}),
        this[xZ(0x815)](),
        (this[xZ(0x10f4)] = new eU(kM, this))));
    }
    ["storedAttributes"];
    [lI(0x14ec)] = new Map();
    [lI(0x154e)] = !0x1;
    [lI(0xe14)] = 0x0;
    [lI(0xe01)] = 0x1;
    [lI(0x461)] = new eV();
    [lI(0x10f4)];
    get ["battlePower"]() {
      const y0 = lI;
      return this[y0(0xe14)];
    }
    [lI(0x11d9)](kM) {
      const y1 = lI;
      if (!this[y1(0x14ec)]["has"](kM)) {
        let kN = new eX(
          this[y1(0x314)],
          kM,
          this,
          this[
            "storedAttributes"
          ][kM],
        );
        this[y1(0x14ec)][y1(0xa01)](kM, kN);
      }
    }
    [lI(0x4e0)](kM) {
      const y2 = lI;
      return this[y2(0x14ec)][y2(0x2f2)](kM);
    }
    [lI(0x18a2)]() {
      const y3 = lI;
      return [
        ...this["attributesMap"][
          y3(0x4f0)
        ](),
      ];
    }
    [lI(0x17fc)]() {
      const y4 = lI;
      (this[y4(0x14ec)][y4(0xcde)](
        (kM) => (this[y4(0x767)][kM["id"]] = kM[y4(0x168a)]),
      ),
        this[y4(0x314)][y4(0x6b3)][y4(0xa01)](
          "attributes",
          this[y4(0x767)],
        ),
        this[y4(0x377)]());
    }
    [lI(0x277)](kM) {
      const y5 = lI;
      this[y5(0x14ec)][y5(0xcde)]((kN) =>
        kN["setValue"](kM[kN["id"]]),
      );
    }
    [lI(0x377)](kM = !0x0) {
      const y6 = lI;
      if (kM && this[y6(0x314)] instanceof gj) {
        let kN =
          this[y6(0x314)][
            "getCurrentFusion"
          ]()?.[y6(0x180f)];
        kN && gk(kN)[y6(0x183f)][y6(0x377)](!0x1);
      }
      (this["modifiers"][
        "applyModifiers"
      ](),
        this[y6(0x461)][y6(0x882)](),
        this[y6(0x16d5)]());
    }
    ["loadAttributes"]() {
      const y7 = lI;
      let kM = Object["entries"](this[y7(0x767)]);
      for (let [kN, kO] of kM) {
        let kQ = new eX(this[y7(0x314)], kN, this, kO);
        this[y7(0x14ec)][y7(0xa01)](kN, kQ);
      }
    }
    async [lI(0x16d5)]() {
      const y8 = lI;
      let kM =
          this[y8(0x4e0)](y8(0x4d2))?.[
            "modifiedValue"
          ] ?? 0x1,
        kN = this[y8(0x4e0)](y8(0x1810))?.[y8(0x12a2)] ?? 0x1,
        kO =
          this["getAttribute"](
            y8(0x1197),
          )?.[y8(0x12a2)] ?? 0x1,
        kQ =
          this[y8(0x4e0)]("dexterity")?.[
            "modifiedValue"
          ] ?? 0x1,
        kR =
          this["getAttribute"](y8(0xdb8))?.[
            y8(0x12a2)
          ] ?? 0x1,
        kS = kM * 1.4 + kR * 1.3 + kN * 1.2 + kQ * 0x1 + kO * 0x1;
      ((this[
        "targetBattlePower"
      ] = Math["floor"](Math["pow"](kS, 2.05))),
        this[y8(0x154e)] || this[y8(0x17b)](this[y8(0x622)]));
    }
    async [lI(0x17b)](kM) {
      const y9 = lI;
      let { health: kN } = this[y9(0x314)];
      for (this[y9(0x154e)] = !0x0; this[y9(0xe14)] !== this[y9(0xe01)]; ) {
        let kO = Math["max"](
          0x1,
          Math["abs"](kM - this[y9(0xe01)]) / 0x32,
        );
        (this[y9(0xe14)] <
          this[
            "targetBattlePower"
          ] &&
          (this[y9(0xe14)] = Math[y9(0x1f5)](
            Math[y9(0x1498)](this[y9(0xe14)] + kO),
            this[
              "targetBattlePower"
            ],
          )),
          this[y9(0xe14)] > this[y9(0xe01)] &&
            (this[
              "cachedBattlePower"
            ] = Math[y9(0xdb2)](
              Math[y9(0x1498)](this[y9(0xe14)] - kO),
              this[
                "targetBattlePower"
              ],
            )),
          kN["updateBar"](),
          await eR[y9(0xc8e)](0x1));
      }
      this[y9(0x154e)] = !0x1;
    }
  },
  eZ = class {
    constructor(kM) {
      const yb = lI;
      this[yb(0xe9c)] = kM;
    }
    [lI(0x1598)] = 0x0;
    get ["id"]() {
      const yc = lI;
      return this[yc(0xe9c)];
    }
    get [lI(0x168a)]() {
      const yf = lI;
      return this[yf(0x1598)];
    }
    [lI(0x1782)](kM) {
      const yg = lI;
      this[yg(0x1598)] = kM;
    }
    [lI(0x882)]() {}
  },
  f0 = class extends eZ {
    constructor(kM) {
      const yh = lI;
      (super(yh(0x170b)), (this[yh(0x314)] = kM));
    }
    [lI(0x882)]() {
      const yj = lI;
      let kM =
        this["dbeEntity"][
          "attributes"
        ]["getAttribute"](yj(0x1810))?.[
          yj(0x12a2)
        ] || 0x1;
      this[yj(0x1782)](kM * 0x14);
    }
  },
  f1 = class extends eZ {
    constructor(kM) {
      const yk = lI;
      (super(yk(0x10cb)), (this[yk(0x314)] = kM));
    }
    [lI(0x882)]() {
      const ym = lI;
      let { attributes: kM } = this[ym(0x314)],
        kN =
          kM["getAttribute"](ym(0x168c))?.[
            "modifiedValue"
          ] || 0x1,
        kO = this[ym(0x1171)]();
      this["setValue"]((kN * kO) / 0x1f4 + 0x1);
    }
    ["getKiProtectBonus"]() {
      const yp = lI;
      let { skills: kM } = this[yp(0x314)],
        kN = kM[yp(0x143f)](yp(0x779));
      return 0x1 + (kN?.[yp(0x1710)] ? kN[yp(0x15b4)] : 0x0) * 0.05;
    }
  },
  f2 = class extends eZ {
    constructor(kM) {
      const yq = lI;
      (super(yq(0x16f0)), (this[yq(0x314)] = kM));
    }
    ["update"]() {
      const yu = lI;
      let kM = this[yu(0x314)][yu(0x183f)][yu(0x10f4)][
        "getMultiplier"
      ](yu(0x16f0));
      this[yu(0x1782)](kM);
    }
  },
  f3 = class extends eZ {
    constructor(kM) {
      const yv = lI;
      (super(yv(0x7d4)), (this[yv(0x314)] = kM));
    }
    [lI(0x882)]() {
      const yw = lI;
      let kM = this["dbeEntity"][yw(0xa1b)](),
        kN =
          0x1 +
          (this[yw(0x314)][yw(0x15e7)][yw(0x143f)](yw(0xeef))?.[yw(0x15b4)] ??
            0x0) /
            0x64;
      this[yw(0x1782)]((0.15 * kN) / kM);
    }
  };
import {
  ButtonState as f4,
  EntityDamageCause as f5,
  InputButton as f6,
} from "@minecraft/server";
var f7 = 0x2,
  f8 = 1.25,
  f9 = class extends eZ {
    constructor(kM) {
      const yx = lI;
      (super("jump"),
        (this[yx(0x314)] = kM),
        kM[yx(0x230)](() => this[yx(0x274)]()));
    }
    ["isMidAir"] = !0x1;
    ["ticks"] = 0x0;
    ["handleJump"]() {
      const yy = lI;
      if (this[yy(0x314)] instanceof gj) {
        let { player: kM, stamina: kN, transformations: kO } = this[yy(0x314)];
        if (
          (kM["isJumping"] &&
            !this[yy(0x144e)] &&
            (this[yy(0x144e)] = !0x0),
          this["isMidAir"])
        ) {
          let { inputInfo: kQ } = kM,
            kR = kM[yy(0xb23)](),
            kS =
              kQ[yy(0xe2e)](f6[yy(0x1910)]) ===
              f4["Pressed"],
            kT = kR["y"] >= 0x0 && this[yy(0x573)] <= this[yy(0x168a)],
            kV = kN[yy(0x105f)] >= f7;
          (kS &&
            kT &&
            kV &&
            (kN[yy(0x111c)](f7),
            kM["applyKnockback"](
              { "x": kR["x"] * f8, "z": kR["z"] * f8 },
              0.5,
            ),
            this[yy(0x573)]++),
            kM["isOnGround"] &&
              ((this[yy(0x144e)] = !0x1),
              (this["ticks"] = 0x0),
              kO[yy(0xf93)]["isOozaru"] &&
                this[
                  "triggerOozaruStomp"
                ]()));
        }
      }
    }
    [lI(0x882)]() {
      const yz = lI;
      let { attributes: kM, skills: kN } = this[yz(0x314)],
        kO = this["dbeEntity"][yz(0xa1b)](),
        kQ = kN[yz(0x143f)]("jump")?.[yz(0x15b4)] ?? 0x1,
        kR = kM["modifiers"][yz(0xff4)](
          this["id"],
        );
      this[yz(0x1782)](((kQ * kR) / kO) * 0x2);
    }
    [lI(0x10ca)]() {
      const yA = lI;
      let { entity: kM } = this["dbeEntity"],
        kN = kM[yA(0x102a)][yA(0x400)]({
          "location": kM[yA(0x430)],
          "maxDistance": 0x4,
        });
      for (let kO of kN) {
        if (kO === kM) continue;
        let kQ = k[yA(0xcdb)](
          k[yA(0xb0b)](kO[yA(0x430)], kM["location"]),
        );
        try {
          (kO[yA(0xf7e)](0x1, {
            "damagingEntity": kM,
            "cause":
              f5["entityAttack"],
          }),
            kO[yA(0x396)](
              { "x": kQ["x"] * 0x5, "z": kQ["z"] * 0x5 },
              0x0,
            ));
        } catch {}
      }
    }
  },
  fb = class extends eZ {
    constructor(kM) {
      const yB = lI;
      (super("ki_consume"),
        (this[yB(0x314)] = kM));
    }
    [lI(0x882)]() {
      const yC = lI;
      let kM = this[yC(0x314)][yC(0x183f)][yC(0x10f4)][yC(0xff4)](yC(0xc20)),
        kN =
          this[
            "getTotalSkillKiDrain"
          ](),
        kO =
          this[
            "getTransformationKiDrain"
          ]();
      this[yC(0x1782)]((kN + kO) * kM);
    }
    [lI(0x118a)]() {
      const yD = lI;
      return this["dbeEntity"][yD(0x15e7)]
        [yD(0x1891)]()
        [yD(0xc5e)](({ isEnabled: kM, type: kN }) => kM && kN !== yD(0x1419))
        [yD(0x142a)](
          (kM, { kiDrain: kN, kiDrainTrigger: kO }) =>
            kN > 0x0 && kO === "always" ? kM + kN : kM,
          0x0,
        );
    }
    [lI(0x1417)]() {
      const yE = lI;
      return this[yE(0x314)][
        "transformations"
      ][yE(0xf93)]["kiDrain"];
    }
  },
  fc = class extends eZ {
    constructor(kM) {
      const yF = lI;
      (super(yF(0x93a)), (this["dbeEntity"] = kM));
    }
    [lI(0x882)]() {
      const yG = lI;
      let kM =
        this[yG(0x314)][yG(0x183f)][
          "getAttribute"
        ]("spirit")?.[yG(0x12a2)] || 0x1;
      this[yG(0x1782)](kM * 0x32);
    }
  },
  ff = class extends eZ {
    constructor(kM) {
      const yH = lI;
      (super("melee_damage"),
        (this[yH(0x314)] = kM));
    }
    [lI(0x882)]() {
      const yI = lI;
      let { attributes: kM } = this[yI(0x314)],
        kN = kM[yI(0x4e0)](yI(0x4d2))?.[yI(0x12a2)] || 0x1,
        kO = this[yI(0xd6e)]();
      this[yI(0x1782)](kN * kO);
    }
    [lI(0xd6e)]() {
      const yJ = lI;
      let { skills: kM } = this[yJ(0x314)],
        kN = kM[yJ(0x143f)]("ki_fist");
      return 0x1 + (kN?.[yJ(0x1710)] ? kN[yJ(0x15b4)] : 0x0) * 0.05;
    }
  },
  fg = class extends eZ {
    constructor(kM) {
      const yK = lI;
      (super(yK(0x467)), (this[yK(0x314)] = kM));
    }
    [lI(0x882)]() {
      const yL = lI;
      let kM = this[yL(0x314)][yL(0x183f)][yL(0x10f4)][yL(0xff4)](yL(0x467)),
        kN = (this[yL(0x314)]["race"]?.[yL(0x1491)] ?? 0x1) * kM;
      this[yL(0x1782)](kN);
    }
  };
import { system as fh } from "@minecraft/server";
var fj = class extends eZ {
  constructor(kM) {
    const yM = lI;
    (super("running_speed"),
      (this[yM(0x314)] = kM),
      ((this[yM(0x1900)] = kM instanceof gj),
      this[yM(0x1900)] && kM[yM(0x230)](() => this[yM(0x1de)]())));
  }
  [lI(0x40f)] = !0x1;
  [lI(0x1900)];
  get [lI(0x11cb)]() {
    return Math["floor"](
      this["value"] * 0x2 + 0x1,
    );
  }
  [lI(0x7bb)](kM) {
    const yN = lI;
    let { entity: kN } = this[yN(0x314)],
      kO = this[yN(0x5a5)](kM),
      kQ = kN["getComponent"](yN(0x1220)),
      kR = kN[yN(0x15cf)](yN(0xcac));
    if (!kQ || !kR) return;
    let kS = this[
      "normalizeSpeedValue"
    ](kQ[yN(0x105f)]);
    kO !== kS &&
      fh[yN(0x13f2)](() => {
        const yO = yN;
        kN[yO(0x651)] && (kR[yO(0x125f)](kO / 0x5), kQ[yO(0x125f)](kO));
      });
  }
  [lI(0x882)]() {
    const yP = lI;
    let { attributes: kM } = this[yP(0x314)],
      kN = kM[yP(0x4e0)](yP(0x168c))?.[yP(0x12a2)] || 0x1,
      kO = kM[yP(0x10f4)][yP(0xff4)](this["id"]),
      kQ = this[yP(0x314)][yP(0xa1b)](),
      kR = Math["min"](((kN / 0x3e8 + 0.1) * kO) / kQ, 0.2);
    (this[yP(0x1782)](kR),
      this["dbeEntity"] instanceof gj
        ? this[yP(0xe23)]()
        : this[yP(0x7bb)](
            this["dbeEntity"][yP(0xef6)][yP(0x9e4)]
              ? this[yP(0x168a)] / 0x2
              : this["value"],
          ));
  }
  ["handleSpeed"]() {
    const yQ = lI;
    let { entity: kM, stamina: kN } = this[yQ(0x314)],
      { isSprinting: kO } = kM,
      kQ = this[yQ(0x11cb)],
      kR = kN["currentValue"] >= kQ;
    (kO &&
      (kN[yQ(0x111c)](kQ),
      !this["wasSprinting"] &&
        kN[yQ(0x105f)] &&
        ((this[yQ(0x40f)] = !0x0), this[yQ(0xe23)]())),
      this[yQ(0x40f)] &&
        (!kO || !kR) &&
        ((this[yQ(0x40f)] = !0x1), this[yQ(0xe23)]()));
  }
  ["normalizeSpeedValue"](
    kM,
  ) {
    const yR = lI;
    let kN = Math[yR(0xf18)](kM * 0x1388) / 0x1388;
    return this[yR(0x1900)] ? kN : kN + 0.2;
  }
  [lI(0xe23)]() {
    const yS = lI;
    let { entity: kM, stamina: kN } = this[yS(0x314)],
      { isSprinting: kO } = kM;
    this["setSpeed"](
      (kO && kN["currentValue"]) ||
        !this[yS(0x1900)]
        ? this[yS(0x168a)] * 1.5
        : this[yS(0x168a)],
    );
  }
};
import { system as fk } from "@minecraft/server";
var fm = class extends eZ {
    constructor(kM) {
      const yT = lI;
      (super(yT(0x7d6)), (this[yT(0x314)] = kM));
    }
    ["inTransition"] = !0x1;
    [lI(0x18a4)] = 0x1;
    [lI(0x882)]() {
      const yU = lI;
      let kM = this[yU(0x314)][yU(0x183f)][
          "modifiers"
        ][yU(0xff4)](this["id"]),
        kN = (this[yU(0x314)][yU(0x1679)] ?? 0x1) * kM;
      if (
        (this["setValue"](kN),
        this["dbeEntity"] instanceof gj)
      ) {
        let kO = this[yU(0x314)][yU(0xd9c)]();
        if (kO && !kO[yU(0x681)]) {
          this[yU(0x652)](0x0);
          return;
        }
      }
      if (
        ((this[yU(0x18a4)] = i(this["value"], 0x0, 0x2)),
        !this[yU(0xc19)])
      ) {
        let kQ =
          this["dbeEntity"][yU(0xf95)][yU(0x15cf)](
            "minecraft:scale",
          )?.["value"] ?? 0x1;
        this[yU(0x1245)](kQ);
      }
    }
    ["setScale"](kM) {
      const yV = lI;
      let kN = Math[yV(0xf18)](kM * 0x64);
      fk["run"](() => {
        const yW = yV;
        try {
          this[yW(0x314)][yW(0xf95)][yW(0xfea)](
            "dbe:scale_" + kN,
          );
        } catch {
          this[yW(0xc19)] = !0x1;
        }
      });
    }
    async ["transitionSize"](kM) {
      const yX = lI;
      let kN = kM;
      for (this[yX(0xc19)] = !0x0; this[yX(0xc19)]; ) {
        (this[yX(0x18a4)] > kN
          ? (kN = Math[yX(0x1f5)](kN + 0.05, this[yX(0x18a4)]))
          : this[yX(0x18a4)] < kN &&
            (kN = Math[yX(0xdb2)](kN - 0.05, this[yX(0x18a4)])),
          this["setScale"](kN));
        let kO = i(this[yX(0x168a)], 0x0, 0x2);
        if (kN === this[yX(0x18a4)] || this[yX(0x18a4)] !== kO) {
          this[yX(0xc19)] = !0x1;
          break;
        }
        await fk[yX(0xc8e)](0x1);
      }
    }
  },
  fp = class extends eZ {
    constructor(kM) {
      const yY = lI;
      (super("stamina"), (this[yY(0x314)] = kM));
    }
    [lI(0x882)]() {
      const yZ = lI;
      let kM =
        this["dbeEntity"][yZ(0x183f)][yZ(0x4e0)](
          yZ(0x1810),
        )?.[yZ(0x12a2)] || 0x1;
      this[yZ(0x1782)](Math[yZ(0xdb2)](kM * 0x14, 0xc8));
    }
  };
import { EquipmentSlot as fq } from "@minecraft/server";
var fu = class {
    constructor(kM) {
      const z0 = lI;
      ((this["dbeEntity"] = kM),
        (this[z0(0x9e4)] = !!this[z0(0x314)][z0(0xf95)][z0(0x10c1)](
          z0(0xef9),
        )));
    }
    [lI(0x188f)] = !0x1;
    get [lI(0x9e4)]() {
      return this["_isGuarding"];
    }
    set ["isGuarding"](kM) {
      const z1 = lI;
      if (kM !== this[z1(0x9e4)])
        try {
          ((this["_isGuarding"] = kM),
            this[z1(0x314)][z1(0xf95)][z1(0x36a)](z1(0xef9), kM),
            this["dbeEntity"][
              "toggleMovement"
            ](!kM));
          let { dimension: kN, location: kO } = this[z1(0x314)][z1(0xf95)];
          kN["playSound"](
            "common.swing",
            kO,
          );
        } catch {}
    }
    ["applyDodgeEffects"]() {
      const z2 = lI;
      let { entity: kM } = this[z2(0x314)],
        { dimension: kN, location: kO } = kM,
        kQ = [
          z2(0x14ed),
          "animation.player.dodge_left_1",
          z2(0x14d1),
          z2(0x1366),
          z2(0x511),
        ],
        kR = kQ[Math[z2(0x1498)](Math[z2(0xa6b)]() * kQ[z2(0x6e9)])];
      (kM[z2(0x1733)](kR), kN[z2(0x16c)](z2(0x245), kO));
    }
    [lI(0x52d)](kM) {
      const z3 = lI;
      let { cooldowns: kN } = this[z3(0x314)];
      (kM
        ? kN[z3(0x1602)](z3(0xef6), kM ?? 0x3e8)
        : kN[z3(0x43c)]("guard"),
        (this["isGuarding"] = !0x1));
    }
    ["shouldDodge"](kM) {
      const z4 = lI;
      if (this[z4(0x314)][z4(0x17b0)]) return !0x1;
      let kN = fy(kM),
        kO = this["dbeEntity"][z4(0x183f)][
          z4(0x10f4)
        ]["getMultiplier"](z4(0x16f0)),
        kQ = 0x0;
      if (kN) {
        let kR =
            this["dbeEntity"][
              "attributes"
            ]["getAttribute"](z4(0x168c))?.[
              z4(0x12a2)
            ] ?? 0x1,
          kS =
            kN["attributes"][
              "getAttribute"
            ](z4(0x4d2))?.[
              "modifiedValue"
            ] ?? 0x1;
        kQ = ((kR - kS) / (kS + kR)) * kO * 0.25;
      }
      return ((kQ = i(kQ, 0x0, 0x1)), Math[z4(0xa6b)]() < kQ);
    }
    [lI(0x1887)](kM) {
      const z5 = lI;
      let kN = fy(kM);
      if (kN) {
        let { entity: kO, stamina: kQ } = this[z5(0x314)],
          kR =
            (kN[z5(0x183f)][z5(0x461)][z5(0x740)](z5(0x12f3))?.[
              "value"
            ] ?? 0x1) * 0x19;
        (kQ[z5(0x111c)](kR),
          this[z5(0x1605)](),
          kQ[z5(0x105f)] ||
            (this[z5(0x52d)](0x7d0),
            kO["dimension"][z5(0x16c)](
              "common.guard_brake",
              kO[z5(0x430)],
            )));
      }
    }
    [lI(0x1483)]() {
      const z6 = lI;
      let { cooldowns: kM, stamina: kN } =
          this["dbeEntity"],
        kO = kM[z6(0x27a)]("guard");
      if (kO && !kO[z6(0x922)]()) return;
      let kQ =
          aM[z6(0xa2f)](
            this["dbeEntity"][
              "entity"
            ],
            fq[z6(0x74a)],
          )?.["typeId"] === z6(0x734),
        { currentValue: kR, staminaPercent: kS } = kN;
      (!this["isGuarding"] &&
        kQ &&
        kS >= 0x32 &&
        (this[z6(0x9e4)] = !0x0),
        this["isGuarding"] &&
          (!kQ || !kR) &&
          (this[z6(0x9e4)] = !0x1));
    }
    [lI(0x1605)]() {
      const z7 = lI;
      let { entity: kM } = this[z7(0x314)],
        { dimension: kN, location: kO } = kM,
        kQ = kM[z7(0x5c1)](),
        kR = 1.1;
      (kM[z7(0x396)](
        { "x": -kQ["x"] * kR, "z": -kQ["z"] * kR },
        0x0,
      ),
        kM[z7(0x1733)](
          "animation.player.defense_impact",
        ),
        kN[z7(0x16c)]("common.guard", kO));
    }
  },
  fv = class {
    [lI(0x9ac)] = new Map();
    constructor() {
      d6["run"](() => {
        const z8 = d;
        let kM = d2[z8(0xee6)]()["filter"](({ id: kO }) =>
            kO[z8(0xea6)](z8(0x1554)),
          ),
          kN = [];
        for (let kO of kM)
          d0["some"](({ id: kQ }) => kQ === kO["id"]) ||
            kN[z8(0xfef)](kO["id"]);
        kN["length"] > 0x0 &&
          console["warn"](
            z8(0xc26) + kN["join"](z8(0x1d9)),
          );
      });
    }
    [lI(0x18a3)](kM) {
      const z9 = lI;
      return this["entitiesData"][
        z9(0x2f2)
      ](kM);
    }
    [lI(0x128d)](kM) {
      const zb = lI;
      this[zb(0x9ac)]["set"](kM["id"], kM);
    }
  },
  fw = new fv(),
  fx = class lA {
    constructor(kM) {
      const zc = lI;
      ((this[zc(0xf95)] = kM),
        ((this[zc(0x6b3)] = bB(kM, "dbe")),
        (this[zc(0x626)] = fw[zc(0x18a3)](kM["typeId"])),
        (this[
          "entityDefinitions"
        ] =
          this[zc(0x6b3)][zc(0x2f2)](zc(0x10d6)) ??
          this[zc(0x626)]?.[zc(0x37b)]),
        this[zc(0x37b)] && this[zc(0x13d9)](this[zc(0x37b)])));
    }
    static [lI(0xfc8)] = new WeakMap();
    ["data"];
    ["runIds"] = new Set();
    [lI(0x37b)];
    [lI(0x626)];
    [lI(0x7a8)];
    [lI(0xe78)];
    [lI(0x154f)];
    ["_color"];
    [lI(0xa0b)];
    [lI(0xfd1)];
    [lI(0x1294)];
    [lI(0x7c9)];
    [lI(0xa42)];
    ["_guard"];
    [lI(0x76f)];
    [lI(0xdfd)];
    [lI(0x96c)];
    [lI(0xc13)];
    [lI(0x165f)];
    [lI(0x4de)];
    static ["deleteInstance"](kM) {
      const zf = lI;
      this[zf(0xfc8)]["has"](kM) &&
        (fy(kM)?.["clearAllRuns"](),
        this[zf(0xfc8)][zf(0x474)](kM));
    }
    static [lI(0x16b8)](kM) {
      const zg = lI;
      if (!(!kM["isValid"] || !d8(kM))) {
        if (!this["instances"][zg(0x184f)](kM)) {
          let kN;
          if (kM instanceof d5) kN = new gj(kM);
          else {
            kN = new lA(kM);
            let { combatManager: kO } = kN;
            kO &&
              (kO[zg(0xb25)](zg(0x1314), new dx(kN, kO)),
              kO[zg(0xb25)](zg(0x1419), new dY(kN, kO)),
              kO[zg(0xb25)](zg(0x4a5), new e0(kN, kO)),
              kO["addBehavior"](
                zg(0xb88),
                new e2(kN, kO),
              ),
              kM[zg(0x1350)] === zg(0xdc4) &&
                kO[zg(0xb25)](
                  "pirate_gun",
                  new e1(kN, kO),
                ));
          }
          this["instances"][zg(0xa01)](kM, kN);
        }
        return this["instances"][zg(0x2f2)](kM);
      }
    }
    get ["alignment"]() {
      const zh = lI;
      return (
        this[zh(0x7a8)] || (this[zh(0x7a8)] = new ec(this)),
        this["_alignment"]
      );
    }
    get [lI(0x183f)]() {
      const zj = lI;
      if (!this[zj(0xe78)]) {
        this[zj(0xe78)] = new eY(this);
        let { modifiers: kM } = this[zj(0xe78)];
        (this[zj(0xe78)][zj(0x11d9)](zj(0x1810)),
          this["_attributes"][zj(0x11d9)](
            zj(0x168c),
          ),
          this["_attributes"][zj(0x11d9)](
            zj(0x1197),
          ),
          this[zj(0xe78)]["addAttribute"](
            zj(0x4d2),
          ),
          this["_attributes"][zj(0x11d9)](
            "willpower",
          ),
          this[zj(0xe78)]["stats"][
            "addStat"
          ](new f0(this)),
          this[zj(0xe78)]["stats"][zj(0x1098)](new f1(this)),
          this[zj(0xe78)]["stats"][zj(0x1098)](new f2(this)),
          this[zj(0xe78)][zj(0x461)][zj(0x1098)](new f3(this)),
          this[zj(0xe78)][zj(0x461)]["addStat"](
            new f9(this),
          ),
          this[zj(0xe78)][zj(0x461)][zj(0x1098)](new fb(this)),
          this[zj(0xe78)][zj(0x461)][zj(0x1098)](new fc(this)),
          this["_attributes"][zj(0x461)][
            zj(0x1098)
          ](new ff(this)),
          this[zj(0xe78)][zj(0x461)]["addStat"](
            new fg(this),
          ),
          this[zj(0xe78)][zj(0x461)][zj(0x1098)](new fj(this)),
          this[zj(0xe78)][zj(0x461)][zj(0x1098)](new fm(this)),
          this[zj(0xe78)][zj(0x461)]["addStat"](
            new fp(this),
          ),
          kM[zj(0x41a)](),
          this[zj(0x183f)][zj(0x377)]());
      }
      return this[zj(0xe78)];
    }
    get [lI(0x1374)]() {
      const zk = lI;
      return (
        this[zk(0x154f)] || (this[zk(0x154f)] = new e5(this, zk(0x703))),
        this["_chargeBar"]
      );
    }
    get [lI(0xe3f)]() {
      const zm = lI;
      return (
        this[zm(0x7f5)] || (this[zm(0x7f5)] = new eP(this)),
        this[zm(0x7f5)]
      );
    }
    get [lI(0x11b7)]() {
      const zp = lI;
      if (this["entity"] instanceof d5)
        throw new Error(zp(0xaf4));
      return (
        !this["_combatManager"] &&
          this[zp(0x1119)] &&
          (this[zp(0xa0b)] = new e3(this)),
        this["_combatManager"]
      );
    }
    get [lI(0x1739)]() {
      const zq = lI;
      return (
        this[zq(0xfd1)] || (this["_combo"] = new eb(this)),
        this[zq(0xfd1)]
      );
    }
    get [lI(0x18c3)]() {
      const zu = lI;
      return (
        this[zu(0x1294)] || (this[zu(0x1294)] = new e5(this, zu(0x1703))),
        this[zu(0x1294)]
      );
    }
    get [lI(0x2d8)]() {
      const zv = lI;
      return (
        this["_cooldowns"] ||
          (this[zv(0x7c9)] = new dp(this[zv(0x6b3)])),
        this["_cooldowns"]
      );
    }
    get ["defaultScale"]() {
      return (
        this["entityData"]?.[
          "scale"
        ] ?? 0x1
      );
    }
    get ["guard"]() {
      const zw = lI;
      return (
        this[zw(0xc80)] || (this["_guard"] = new fu(this)),
        this["_guard"]
      );
    }
    get [lI(0x826)]() {
      const zx = lI;
      return (
        this[zx(0xa42)] || (this[zx(0xa42)] = new ek(this)),
        this[zx(0xa42)]
      );
    }
    get ["ki"]() {
      const zy = lI;
      return (
        this[zy(0x76f)] || (this[zy(0x76f)] = new ew(this)),
        this[zy(0x76f)]
      );
    }
    get ["masteries"]() {
      const zz = lI;
      return (
        this[zz(0xdfd)] || (this[zz(0xdfd)] = new du(this[zz(0x6b3)])),
        this[zz(0xdfd)]
      );
    }
    get ["race"]() {
      const zA = lI;
      return (
        this[zA(0x96c)] || this["loadRace"](),
        this[zA(0x96c)]
      );
    }
    get [lI(0x15e7)]() {
      const zB = lI;
      return (
        this[zB(0xc13)] ||
          (this["_skills"] = new dM(this)),
        this[zB(0xc13)]
      );
    }
    get ["stamina"]() {
      const zC = lI;
      return (
        this[zC(0x165f)] || (this[zC(0x165f)] = new ey(this)),
        this["_stamina"]
      );
    }
    get ["transformations"]() {
      const zD = lI;
      return (
        this[zD(0x4de)] ||
          ((this[zD(0x4de)] = new eK(this, this[zD(0x626)])),
          this[
            "_transformations"
          ]["start"]()),
        this[zD(0x4de)]
      );
    }
    get ["advancedCombat"]() {
      const zE = lI;
      return this[zE(0xf95)] instanceof d5 || !!this[zE(0x37b)];
    }
    get [lI(0x2f4)]() {
      const zF = lI;
      return (
        this["entity"] instanceof d5 ||
        this[zF(0x183f)][zF(0x622)] > 0x0
      );
    }
    get [lI(0x1218)]() {
      const zG = lI;
      return this[zG(0x183f)][zG(0x10f4)][
        "hasModifier"
      ](zG(0xc0d));
    }
    get [lI(0x2ba)]() {
      const zH = lI;
      return this[zH(0x626)]?.["isAndroid"] ?? !0x1;
    }
    get ["isDeath"]() {
      const zI = lI;
      return !!this[zI(0xf95)]["getProperty"](
        zI(0xabe),
      );
    }
    get ["isFriendlyDamage"]() {
      const zJ = lI;
      return (
        this[
          "entityDefinitions"
        ]?.[zJ(0x25e)] ?? !0x1
      );
    }
    get [lI(0x1894)]() {
      const zK = lI;
      return !!this[zK(0xf95)][zK(0x10c1)](
        "dbe:is_knocked_out",
      );
    }
    get [lI(0x17b0)]() {
      const zL = lI;
      return !!this["entity"][
        "getProperty"
      ](zL(0x6df));
    }
    get ["target"]() {
      const zM = lI;
      return this[zM(0xf95)][zM(0x171f)];
    }
    get [lI(0x22a)]() {
      const zN = lI;
      return !!this["entity"][zN(0x10c1)](zN(0x5a4));
    }
    get [lI(0xd25)]() {
      const zO = lI;
      return (
        (this["getDensity"]() / 0x4 + 0.75) *
        cZ[zO(0x3b4)][zO(0x3be)]
      );
    }
    ["addTail"]() {
      const zP = lI;
      (this[zP(0x12ae)]?.["id"] === "saiyan" &&
        this["attributes"][zP(0x10f4)][zP(0xc6d)](
          zP(0xc0d),
        ),
        this[zP(0x2d8)][zP(0x43c)](zP(0x1c2)));
    }
    [lI(0x468)](kM) {
      const zQ = lI;
      (d6[zQ(0x468)](kM), this[zQ(0x2e6)][zQ(0x474)](kM));
    }
    ["getDensity"]() {
      const zR = lI;
      let kM = aM[zR(0xa2f)](this[zR(0xf95)], d3[zR(0xbf2)]),
        kN = 0x0;
      if (kM) {
        let kR = kM[zR(0x15cf)](zR(0x1535));
        kR &&
          (kN =
            kR[zR(0x7c4)]["params"]["value"] ??
            0x0);
      }
      let kO = kN + 0x1,
        kQ = 0x0;
      for (let kS of cN(this[zR(0xf95)][zR(0x102a)])[zR(0xe15)](
        this[zR(0xf95)]["location"],
      ))
        if (kS[zR(0x1209)](this[zR(0xf95)][zR(0x430)])) {
          if (kS["id"][zR(0xea6)](zR(0x1450))) {
            let kT =
              kS[zR(0x273)] *
              cZ[zR(0x1706)][
                "REWARD_MODIFIER"
              ];
            kQ = Math["max"](kQ, kT);
          } else kO += kS["density"];
        }
      return ((kO += kQ), kO);
    }
    [lI(0xee5)]() {
      const zS = lI;
      (this[zS(0x826)][zS(0x12d4)](),
        this["ki"][zS(0x12d4)](),
        this[zS(0x33b)][zS(0x12d4)](),
        this["attributes"][zS(0x377)]());
    }
    [lI(0xa4c)](kM = !0x1) {
      const zT = lI;
      (this["race"]?.["id"] === "saiyan" &&
        this[zT(0x183f)][zT(0x10f4)][
          "removeModifier"
        ](zT(0xc0d)),
        kM
          ? this[zT(0x2d8)][zT(0x43c)](
              "tail_regeneration",
            )
          : this[zT(0x2d8)][zT(0x1602)](
              "tail_regeneration",
              0x927c0,
            ),
        this[zT(0xf95)][zT(0x102a)]["playSound"](
          zT(0x1080),
          this[zT(0xf95)][zT(0x430)],
        ));
    }
    [lI(0x230)](kM, kN) {
      const zV = lI;
      let kO = d6["runInterval"](() => {
        const zU = d;
        this[zU(0xf95)][zU(0x651)]
          ? kM(this)
          : (this[zU(0x13a3)](),
            lA["instances"][zU(0x474)](
              this["entity"],
            ));
      }, kN);
      return (this["runIds"][zV(0x5bc)](kO), kO);
    }
    [lI(0x13d9)](kM) {
      const zW = lI;
      if (
        ((this[zW(0x37b)] = JSON["parse"](
          JSON["stringify"]({
            ...this[
              "entityDefinitions"
            ],
            ...kM,
          }),
        )),
        this[zW(0x37b)] && !(this[zW(0xf95)] instanceof d5))
      ) {
        if (
          (this[zW(0x6b3)][zW(0xa01)](zW(0x10d6), this[zW(0x37b)]),
          this[zW(0x37b)][zW(0x183f)])
        ) {
          let kN = this[zW(0x1365)](
            this[zW(0x37b)][zW(0x183f)][zW(0xa06)],
            this[zW(0x37b)][zW(0x183f)]["focus"],
          );
          this["attributes"][zW(0x277)](kN);
        }
        if (
          this[
            "entityDefinitions"
          ][zW(0x1062)]
        ) {
          if (typeof this[zW(0x37b)][zW(0x1062)] == zW(0xc85)) {
            let kO = d1[this[zW(0x37b)][zW(0x1062)]];
            this["ki"][zW(0x16cd)](kO);
          } else
            this["ki"][zW(0x16cd)](
              this[
                "entityDefinitions"
              ]["kiColor"],
            );
        }
        if (
          this[
            "entityDefinitions"
          ][zW(0x15e7)]
        ) {
          for (let kQ of this[zW(0x37b)][zW(0x15e7)])
            this[zW(0x15e7)][
              "tryLearnSkill"
            ](kQ);
        }
        if (this[zW(0x37b)][zW(0xc2b)]) {
          let kR = this[zW(0x37b)][zW(0xc2b)][0x0];
          (this[zW(0x3a6)][zW(0x1053)](this[zW(0x37b)][zW(0xc2b)]),
            this["transformations"]
              [zW(0x172e)](kR)
              ?.[
                "applyTransformation"
              ]());
        }
      }
    }
    [lI(0x1339)](kM) {
      const zX = lI;
      this[zX(0xf95)] instanceof d5 &&
        (kM
          ? cb[zX(0x14bc)](
              this[zX(0xf95)],
              "general_movement",
            )
          : cb[zX(0x26d)](this[zX(0xf95)], {
              "id":
                "general_movement",
              "permissionCategories":
                [d4[zX(0x600)]],
            }));
    }
    [lI(0x13a3)]() {
      const zY = lI;
      for (let kM of this[zY(0x2e6)]) this[zY(0x468)](kM);
    }
    [lI(0x1365)](kM, kN) {
      const zZ = lI;
      let kO = Object["values"](kN)[
          "reduce"
        ]((kR, kS) => kR + kS, 0x0),
        kQ = {};
      for (let [kR, kS] of Object["entries"](kN))
        kQ[kR] = Math[zZ(0xf18)]((kS / kO) * kM);
      return kQ;
    }
    [lI(0xc1a)]() {
      const A0 = lI;
      let kM =
        this[A0(0xf95)] instanceof d5
          ? String(
              this[A0(0xf95)]["getProperty"](
                "dbe:race",
              ),
            )
          : this["entityData"]?.[A0(0x12ae)];
      if (kM) {
        let kN = eN[A0(0x2f2)](kM)?.["getData"]();
        if (kN) this[A0(0x96c)] = new eO(kN);
        else throw new eL(kM);
      }
    }
  };
function fy(kM) {
  const A1 = lI;
  return fx[A1(0x16b8)](kM);
}
var fz = class extends cQ {
  [lI(0x2ec)];
  [lI(0xc4d)] = [];
  constructor(kM, kN, kO) {
    const A2 = lI;
    (super(kM, kN, kO), (this[A2(0x2ec)] = kN));
  }
  get ["canStart"]() {
    const A3 = lI;
    if (this[A3(0x1055)]) {
      let { player: kM } = this[A3(0x33c)]["quest"][A3(0x110a)],
        { dimension: kN, location: kO } = kM,
        kQ =
          cN(kN)["getTopRegionAt"](
            kO,
          )?.[A3(0x77d)] ?? !0x0,
        kR = b5[
          "isValidSpawnLocation"
        ](kN, kO);
      if (!kQ)
        return (
          kM[A3(0xd77)]({ "translate": A3(0x10e2) }),
          !0x1
        );
      if (!kR)
        return (
          kM["sendMessage"]({
            "translate": A3(0x108b),
          }),
          !0x1
        );
    }
    return !0x0;
  }
  get [lI(0x37b)]() {
    const A4 = lI;
    return (
      this[A4(0x2ec)][
        "entityDefinitions"
      ] ||
      fw[
        "getDBEEntityDataByTypeId"
      ](this["entityTypeId"])?.[A4(0x37b)]
    );
  }
  get ["entityTypeId"]() {
    const A5 = lI;
    return this[A5(0x2ec)][A5(0xf95)];
  }
  get [lI(0x1726)]() {
    const A6 = lI;
    return this[A6(0x2ec)]["count"] ?? 0x1;
  }
  get [lI(0xfda)]() {
    const A7 = lI;
    return (
      this[A7(0x2ec)][
        "entityDefinitions"
      ]?.["spawnEvent"] || void 0x0
    );
  }
  get [lI(0x1055)]() {
    const A8 = lI;
    return this[A8(0x2ec)][A8(0x1055)] ?? !0x1;
  }
  [lI(0x561)]() {
    const A9 = lI;
    return {
      "rawtext": [
        {
          "translate": this[A9(0x33c)][A9(0x12d2)]
            ? "quest.objective.defeat_enemy_time"
            : A9(0x196),
          "with": {
            "rawtext": [
              {
                "translate":
                  A9(0x290) +
                  this[A9(0x1640)][A9(0xc74)](A9(0x17b3), "") +
                  ".name",
              },
            ],
          },
        },
      ],
    };
  }
  ["onStart"]() {
    const Ab = lI;
    this[Ab(0x1055)] &&
      (this[Ab(0x1124)]
        ? this["spawnEntities"]()
        : this[Ab(0x33c)][
            "failObjective"
          ]());
  }
  [lI(0x916)]() {
    const Ac = lI;
    this[Ac(0xe16)]();
  }
  [lI(0xb51)]() {
    const Af = lI;
    let kM = this[Af(0x37b)]?.[Af(0x183f)]?.["total"] ?? 0x0;
    return Math[Af(0x1498)](
      ((kM * this[Af(0x1726)]) / cU[Af(0xb4a)][Af(0xa05)]) * 0.5,
    );
  }
  [lI(0xe16)]() {
    const Ag = lI;
    let { player: kM } = this[Ag(0x33c)]["quest"][Ag(0x110a)],
      kN = [...this[Ag(0xc4d)]];
    if (!this[Ag(0xc4d)]["length"])
      for (let kO of cV[Ag(0xee6)]()) {
        let kQ = cY["getDimension"](
          kO["typeId"],
        );
        for (let kR of kQ[Ag(0x400)]())
          kR[Ag(0x1573)](Ag(0x150b)) ===
            this["id"] + "_" + kM["id"] &&
            kN["push"](kR);
      }
    cX[Ag(0xbc4)](() => {
      const Ah = Ag;
      this[Ah(0xc4d)] = [];
      for (let kS of kN) kS[Ah(0x651)] && kS[Ah(0x1596)]();
    }, 0x14);
  }
  [lI(0xd32)]() {
    const Aj = lI;
    let { dbePlayer: kM } = this[Aj(0x33c)][Aj(0x356)],
      { player: kN } = kM;
    this[Aj(0xe16)]();
    for (let kO = 0x0; kO < this[Aj(0x1726)]; kO++) {
      let kQ =
          this["entityTypeId"] ===
          "dbe:shadow_dummy",
        kR;
      if (kQ) kR = kM[Aj(0x34b)]();
      else {
        ((kR = kN[Aj(0x102a)]["spawnEntity"](
          this[Aj(0x1640)],
          kN[Aj(0x430)],
        )),
          kR["applyKnockback"](
            {
              "x": (Math[Aj(0xa6b)]() < 0.5 ? -0x1 : 0x1) * 0x4,
              "z": (Math[Aj(0xa6b)]() < 0.5 ? -0x1 : 0x1) * 0x4,
            },
            0x0,
          ));
        let kS = fy(kR);
        kS &&
          this[
            "entityDefinitions"
          ] &&
          kS[Aj(0x13d9)](this[Aj(0x37b)]);
      }
      (this["spawnEvent"] &&
        kR[Aj(0xfea)](this[Aj(0xfda)]),
        kR[Aj(0x2a7)](Aj(0x150b), this["id"] + "_" + kN["id"]),
        this[Aj(0xc4d)][Aj(0xfef)](kR));
    }
  }
};
bH["on"](
  "entity_died",
  ({ damageSource: kM, entity: kN }) => {
    const Ak = lI;
    if (
      kM["damagingEntity"] instanceof
      cW
    ) {
      let { quests: kO } = gk(kM[Ak(0xe22)]),
        kQ =
          kO["getActiveQuests"]();
      for (let kR of kQ) {
        let kS = kR[Ak(0x2b8)]();
        for (let kT of kS)
          kT instanceof fz &&
            kN[Ak(0x1350)] === kT[Ak(0x1640)] &&
            kT["addProgress"](0x1);
      }
    }
  },
);
import { system as fA } from "@minecraft/server";
import { ActionFormData as fB } from "@minecraft/server-ui";
async function fC(kM, kN, kO) {
  let kQ = kO["length"];
  if (!kQ) return !0x0;
  let kR = 0x0;
  return new Promise((kS) => {
    fA["run"](async () => {
      const Am = d;
      for (;;) {
        let kT = new fB();
        (kT["title"](kN),
          kT[Am(0x170b)](kO[kR]),
          kT["button"](kR > 0x0 ? Am(0x191c) : ""),
          kT["button"](">>"));
        let kV = await kT[Am(0xda4)](kM);
        if (kV[Am(0x331)]) {
          kS(!0x1);
          return;
        }
        if ((kV[Am(0x1227)] === 0x0 && kR--, kV[Am(0x1227)] === 0x1)) {
          if (kR >= kQ - 0x1) {
            kS(!0x0);
            return;
          } else kR++;
        }
      }
    });
  });
}
var fD = class extends cQ {
    [lI(0x2ec)];
    constructor(kM, kN, kO) {
      (super(kM, kN, kO), (this["taskData"] = kN));
    }
    get [lI(0x10f6)]() {
      const Ap = lI;
      return this["taskData"][Ap(0x10f6)] ?? 0x0;
    }
    get [lI(0x3ee)]() {
      const Aq = lI;
      return this[Aq(0x2ec)][Aq(0xf95)];
    }
    [lI(0xfa5)]() {
      const Au = lI;
      let kM = [];
      for (let kN = 0x0; kN < this[Au(0x10f6)]; kN++)
        kM[Au(0xfef)](
          Au(0x1092) +
            this[Au(0x33c)][Au(0x356)]["id"] +
            Au(0x2cb) +
            (this[Au(0x33c)][Au(0x1257)] + 0x1) +
            Au(0x84c) +
            (kN + 0x1),
        );
      return kM;
    }
    ["getDescription"]() {
      const Av = lI;
      return {
        "rawtext": [
          {
            "translate": Av(0x6d8),
            "with": {
              "rawtext": [
                {
                  "translate":
                    Av(0x290) +
                    this[Av(0x3ee)][Av(0xc74)](Av(0x17b3), "") +
                    Av(0xe4f),
                },
              ],
            },
          },
        ],
      };
    }
    async [lI(0x17b1)]() {
      const Aw = lI;
      let kM = await fC(
        this["objective"]["quest"][
          Aw(0x110a)
        ][Aw(0x193c)],
        Aw(0xbaa),
        this[Aw(0xfa5)](),
      );
      return (kM && this[Aw(0x7db)](), kM);
    }
  },
  fE = class {
    constructor(kM, kN, kO) {
      const Ax = lI;
      ((this["questData"] = kM),
        (this[Ax(0xd20)] = kN),
        ((this["progress"] = {
          "id": kM["id"],
          "started":
            kO?.["started"] ?? !0x1,
          "objectives":
            kO?.["objectives"] || [],
        }),
        cq[Ax(0x13f2)](() => {
          const Ay = Ax;
          (this[Ay(0x507)](), this[Ay(0x822)]());
        })));
    }
    ["objectivesSet"] = new Set();
    [lI(0x10db)] = new Set();
    [lI(0x11ff)];
    get [lI(0x1936)]() {
      const Az = lI;
      return this[Az(0xcb4)]["autoStart"] ?? !0x1;
    }
    get [lI(0xb02)]() {
      const AA = lI;
      return (
        this[AA(0xcb4)][AA(0xb02)] ?? AA(0x1092) + this["id"] + AA(0x7ed)
      );
    }
    get [lI(0x110a)]() {
      const AB = lI;
      return this["questManager"][
        AB(0x110a)
      ];
    }
    get ["id"]() {
      return this["questData"]["id"];
    }
    get [lI(0x8eb)]() {
      return (
        this["questData"][
          "isHiddenActive"
        ] ?? !0x1
      );
    }
    get ["isStarted"]() {
      const AC = lI;
      return this[AC(0x11ff)][AC(0x1476)];
    }
    get ["ordered"]() {
      const AD = lI;
      return this[AD(0xcb4)][AD(0x1496)] ?? !0x0;
    }
    get [lI(0x109b)]() {
      const AE = lI;
      return (
        this[AE(0xcb4)][
          "preDialogCount"
        ] ?? 0x0
      );
    }
    get [lI(0x415)]() {
      const AF = lI;
      return (
        this[AF(0xcb4)]["title"] ??
        "quest." + this["id"] + AF(0x797)
      );
    }
    get [lI(0x180e)]() {
      const AG = lI;
      return this["questData"][AG(0x180e)];
    }
    [lI(0xf0e)]() {
      const AH = lI;
      let { player: kM } =
        this[AH(0xd20)]["dbePlayer"];
      if (
        (kM[AH(0x16c)](AH(0x1820)),
        kM["sendMessage"]({
          "rawtext": [
            {
              "translate": AH(0x8f4),
              "with": {
                "rawtext": [
                  {
                    "translate":
                      this["title"],
                  },
                ],
              },
            },
          ],
        }),
        this[AH(0x180e)] === AH(0x476))
      ) {
        let kO = cA[AH(0xf47)](this["id"]);
        kO &&
          (this[AH(0xd20)][AH(0x57c)](kO["id"]),
          kO ===
            cA[
              "getQuestDataByIndex"
            ](0x0, AH(0x476)) &&
            this["questManager"][
              AH(0x1246)
            ]++);
      }
      this[AH(0x937)]();
      let kN = this["type"] !== AH(0x476);
      (this[AH(0xd20)][AH(0x1aa)](this["id"], kN),
        bH["dispatch"](
          "quest_completed",
          { "quest": this },
        ));
    }
    [lI(0x6e2)]() {
      const AI = lI;
      return [...this[AI(0xdf1)][AI(0x4f0)]()];
    }
    [lI(0x1337)]() {
      const AJ = lI;
      return this[AJ(0xcb4)]["objectives"];
    }
    ["getDialogueKeys"]() {
      const AK = lI;
      let kM = [];
      for (let kN = 0x0; kN < this[AK(0x109b)]; kN++)
        kM[AK(0xfef)](AK(0x1092) + this["id"] + AK(0x84c) + (kN + 0x1));
      return kM;
    }
    [lI(0x7d9)]() {
      const AL = lI;
      let kM = this[AL(0x6e2)]()["filter"](
        ({ isCompleted: kN }) => !kN,
      );
      return kM[AL(0x6e9)] ? (this[AL(0x1496)] ? [kM[0x0]] : kM) : [];
    }
    [lI(0x2b8)]() {
      const AM = lI;
      let kM = [];
      for (let kN of this[AM(0x7d9)]()) {
        let kO = kN[AM(0x35c)]()[AM(0xc5e)](({ isCompleted: kQ }) => !kQ);
        kM["push"](...kO);
      }
      return kM;
    }
    [lI(0x783)]() {
      const AN = lI;
      return this[AN(0x7d9)]()[0x0];
    }
    ["getProgress"]() {
      const AO = lI;
      return {
        ...this[AO(0x11ff)],
        "objectives": this[AO(0x6e2)]()[
          AO(0x186b)
        ]((kM) => kM[AO(0x8af)]()),
      };
    }
    [lI(0xb51)]() {
      const AP = lI;
      return Math[AP(0xdb2)](
        ...this["getAllTasks"]()[AP(0x186b)](
          (kM) => kM[AP(0xb51)](),
        ),
      );
    }
    [lI(0x185)]() {
      const AQ = lI;
      return [...this[AQ(0x10db)][AQ(0x4f0)]()];
    }
    [lI(0x6c7)]() {
      const AR = lI;
      return this[AR(0x6e2)]()[AR(0x1ab)]((kM) => kM[AR(0x35c)]());
    }
    [lI(0xad8)](kM) {
      const AS = lI;
      return this[AS(0x2b8)]()[AS(0xef4)]((kN) =>
        kN instanceof fD
          ? kN[AS(0x3ee)] === kM[AS(0x1350)]
          : kN instanceof fz
            ? kN["entityTypeId"] ===
              kM["typeId"]
            : !0x1,
      );
    }
    [lI(0xa3d)]() {
      const AT = lI;
      let kM = [],
        kN = this[AT(0x387)] ? this[AT(0x7d9)]() : this[AT(0x6e2)](),
        kO = 0x1;
      for (let kQ of kN) {
        let kR = kQ[AT(0xe35)]()[AT(0x109c)],
          kS = [];
        (kR
          ? (kS = [
              {
                "text":
                  "
 " +
                  (this[AT(0x1496)] ? kQ[AT(0x1257)] + kO + "." : "-") +
                  " ",
              },
              ...kR,
            ])
          : kO--,
          kM[AT(0xfef)]({ "rawtext": kS }));
      }
      return { "rawtext": kM };
    }
    ["listRewards"]() {
      const AU = lI;
      let kM = [];
      return (
        kM[AU(0xfef)](
          ...this["getRewards"]()[AU(0x186b)](
            (kN) => {
              const AV = AU;
              let kO =
                  kN[
                    "getDescription"
                  ]()[AV(0x109c)],
                kQ = [];
              return (
                kO && (kQ = [{ "text": AV(0x272) }, ...kO]),
                { "rawtext": kQ }
              );
            },
          ),
        ),
        { "rawtext": kM }
      );
    }
    [lI(0x39f)]() {
      const AW = lI;
      return this[AW(0x6e2)]()["every"](
        ({ isCompleted: kM }) => kM,
      );
    }
    ["restartInProgressObjectives"]() {
      const AX = lI;
      if (this[AX(0x387)]) {
        let kM = this[AX(0x7d9)]();
        for (let kN of kM) kN["restart"]();
      }
    }
    [lI(0xf73)]() {
      const AY = lI;
      let { player: kM } =
          this["questManager"][AY(0x110a)],
        kN = this[AY(0x7d9)]();
      if (this[AY(0xd20)][AY(0x593)](this["type"])) {
        kM["sendMessage"]({
          "rawtext": [
            {
              "translate": AY(0x3f5),
              "with": {
                "rawtext": [
                  {
                    "translate":
                      AY(0x1092) +
                      this[AY(0x180e)] +
                      ".plural",
                  },
                ],
              },
            },
          ],
        });
        return;
      }
      if (
        ((this[AY(0x11ff)]["started"] = !0x0),
        this["questManager"][
          "saveProgress"
        ](),
        kN["length"] > 0x0)
      ) {
        if (this[AY(0x1496)]) {
          let kO = this[AY(0x783)]();
          kO?.[AY(0x1936)] && kO[AY(0x812)]();
        } else {
          for (let kQ of kN) kQ[AY(0x812)]();
        }
      }
      this["isStarted"] &&
        kM[AY(0xd77)]({
          "rawtext": [
            {
              "translate": AY(0x987),
              "with": {
                "rawtext": [
                  { "translate": this[AY(0x415)] },
                ],
              },
            },
          ],
        });
    }
    [lI(0x3f8)]() {
      const AZ = lI;
      for (let kM of this[
        "getAllObjectives"
      ]())
        kM[AZ(0xe50)] && kM[AZ(0x56f)]();
      ((this["progress"][AZ(0x1476)] = !0x1),
        this["questManager"][AZ(0x37f)]());
    }
    [lI(0x111d)]() {
      const B1 = lI;
      return (
        this["getAllTasks"]()[
          "reduce"
        ]((kM, kN) => {
          const B0 = d;
          if (kN instanceof fz) {
            let kO = kN[B0(0x37b)]?.[B0(0x183f)]?.[B0(0xa06)] ?? 0x0;
            return kM + kO * kN[B0(0x1726)];
          }
          return kM;
        }, 0x0) /
        (this[B1(0xd20)][B1(0x1246)] + 0x1)
      );
    }
    async [lI(0x937)]() {
      const B2 = lI;
      let { player: kM } = this[B2(0x110a)],
        kN = [];
      for (let kO of this[B2(0x185)]()) {
        if (kO[B2(0x17f9)] <= 0x0) continue;
        let kQ = kO[B2(0x17f4)]();
        kQ && kN["push"](kQ);
        try {
          kO["grantReward"](this[B2(0x110a)]);
        } catch (kR) {
          console["warn"](B2(0x188e), kR);
        }
      }
      (await cq[B2(0xc8e)](0x28),
        aQ["sendSequence"](kM, kN, {
          "delayBetweenMessages": 0x14,
          "popSound": B2(0x17da),
        }));
    }
    [lI(0x507)]() {
      const B3 = lI;
      for (
        let kM = 0x0;
        kM <
        this[B3(0xcb4)]["objectives"][B3(0x6e9)];
        kM++
      ) {
        let kN =
            this["questData"][
              "objectives"
            ][kM],
          kO = this[B3(0x11ff)][B3(0x1162)][kM],
          kQ = new cT(this, kN, kO);
        cv[B3(0x4c7)](
          kQ["requirements"],
          this[B3(0x110a)],
        ) && this[B3(0xdf1)][B3(0x5bc)](kQ);
      }
    }
    [lI(0x822)]() {
      const B4 = lI;
      for (let kM of this[B4(0xcb4)][B4(0x311)]) {
        let kN = this[B4(0x111d)](),
          kO = cx[B4(0x2f2)](kM[B4(0x180e)]);
        if (kO) {
          let kQ = new kO(kM);
          (this[B4(0x10db)][B4(0x5bc)](kQ),
            kQ[B4(0x86b)] ===
              "based_on_enemies" &&
              kQ[B4(0x1782)](kN));
        }
      }
    }
  },
  fF = class extends fE {
    constructor(kM, kN, kO) {
      const B5 = lI;
      (super(kM, kN, kO), (this[B5(0xd20)] = kN), (this[B5(0xcb4)] = kM));
    }
    ["questData"];
    get [lI(0x39c)]() {
      const B6 = lI;
      return this["questData"][B6(0x39c)];
    }
    get [lI(0xbed)]() {
      const B7 = lI;
      return this["questData"][B7(0xbed)];
    }
  },
  fG = class {
    constructor(kM, kN, kO) {
      const B8 = lI;
      ((this[B8(0x89c)] = kM), (this[B8(0x770)] = kN), (this[B8(0x768)] = kO));
    }
    get ["id"]() {
      const B9 = lI;
      return this[B9(0x768)][B9(0x126c)];
    }
    get ["friendshipPoints"]() {
      const Bb = lI;
      return this[Bb(0x768)][
        "friendshipPoints"
      ];
    }
    ["addFriendshipPoints"](
      kM,
    ) {
      const Bc = lI;
      ((this["masterProgress"][
        Bc(0x43b)
      ] += kM),
        this[Bc(0x770)][Bc(0x37f)]());
    }
    [lI(0x7f9)]() {
      const Bf = lI;
      return Math[Bf(0x1498)](this[Bf(0x43b)] / 0x64);
    }
    [lI(0x181e)]() {
      const Bg = lI;
      return this[Bg(0x770)][Bg(0x110a)]["quests"]
        [Bg(0x99c)]()
        [
          Bg(0xc5e)
        ]((kM) => kM instanceof fF && kM[Bg(0x39c)] === this["id"]);
    }
    ["getProgress"]() {
      const Bh = lI;
      return this[Bh(0x768)];
    }
    [lI(0xcba)]() {
      const Bj = lI;
      let { dbePlayer: kM } = this[Bj(0x770)],
        { quests: kN } = kM,
        kO = this[Bj(0x7f9)]();
      for (let { requiredFriendshipLevel: kQ, trialQuestId: kR } of this[
        Bj(0x89c)
      ][Bj(0x1f8)])
        kN[Bj(0x784)](kR) ||
          kN[Bj(0x5fb)]()[Bj(0x608)](kR) ||
          (kO >= kQ && kN[Bj(0x57c)](kR));
    }
  },
  fH = class {
    constructor(kM) {
      const Bk = lI;
      ((this[Bk(0x110a)] = kM),
        ((this[Bk(0x8e2)] = kM[Bk(0x6b3)]["get"](
          "masters",
        ) ?? {
          "currentMasterId": "",
          "oldMasterId": "",
          "masters": [],
        }),
        this["loadMasters"]()));
    }
    [lI(0x8e2)];
    [lI(0x18f)] = new Map();
    [lI(0x55b)]() {
      const Bm = lI;
      return [...this["masters"][Bm(0x4f0)]()];
    }
    [lI(0x112e)]() {
      const Bp = lI;
      return this[Bp(0x18f)]["get"](this[Bp(0x8e2)][Bp(0x10a1)]);
    }
    [lI(0x979)](kM) {
      return this["masters"]["get"](kM);
    }
    [lI(0x1240)]() {
      const Bq = lI;
      let kM = this[Bq(0x112e)]();
      if (!kM) return Bq(0x1553);
      let kN = cp[Bq(0x2f2)](kM["id"]);
      return kN
        ? kN["localizationKey"]
        : Bq(0x1553);
    }
    [lI(0x13ca)](kM) {
      const Bu = lI;
      return this[Bu(0x18f)][Bu(0x184f)](kM);
    }
    [lI(0x518)](kM) {
      const Bv = lI;
      ((this["mastersData"][Bv(0x60b)] =
        this[Bv(0x8e2)][Bv(0x10a1)]),
        (this[Bv(0x8e2)][Bv(0x10a1)] = kM),
        this["hasMaster"](kM) ||
          (this[Bv(0x8e2)][Bv(0x18f)][Bv(0xfef)]({
            "masterId": kM,
            "friendshipPoints": 0x0,
          }),
          this[Bv(0x1cd)]()),
        this[Bv(0x37f)]());
    }
    [lI(0x1cd)]() {
      const Bw = lI;
      for (let kM of this[Bw(0x8e2)][Bw(0x18f)]) {
        let kN = fJ[Bw(0x1219)](kM[Bw(0x126c)]);
        if (kN) {
          let kO = new fG(kN, this, kM);
          this["masters"][Bw(0xa01)](kO["id"], kO);
        }
      }
    }
    [lI(0x37f)]() {
      const Bx = lI;
      ((this[Bx(0x8e2)][Bx(0x18f)] = this[Bx(0x55b)]()["map"]((kM) =>
        kM[Bx(0x8af)](),
      )),
        this[Bx(0x110a)][Bx(0x6b3)][Bx(0xa01)](
          "masters",
          this[Bx(0x8e2)],
        ));
    }
    [lI(0x189a)]() {
      const By = lI;
      this[By(0x55b)]()["forEach"]((kM) =>
        kM[By(0xcba)](),
      );
    }
  },
  fI = class {
    [lI(0x3dd)] = new Map();
    ["registerMaster"](kM) {
      const Bz = lI;
      this[
        "masterDefinitions"
      ][Bz(0xa01)](kM["id"], kM);
    }
    [lI(0x1219)](kM) {
      const BA = lI;
      return this[BA(0x3dd)][BA(0x2f2)](kM);
    }
  },
  fJ = new fI(),
  fK = class {
    constructor(kM) {
      const BB = lI;
      ((this[BB(0x110a)] = kM),
        (this["_value"] =
          kM["data"][BB(0x2f2)](BB(0x8b0)) ?? 0x0));
    }
    [lI(0x1598)];
    get [lI(0x168a)]() {
      return this["_value"];
    }
    [lI(0x18e0)](kM) {
      const BC = lI;
      this[BC(0x1782)](this[BC(0x1598)] + kM);
    }
    ["removeValue"](kM) {
      const BD = lI;
      this[BD(0x1782)](this["_value"] - kM);
    }
    [lI(0x1782)](kM) {
      const BE = lI;
      kM !== this["_value"] &&
        ((this["_value"] = kM),
        this["dbePlayer"][BE(0x6b3)][BE(0xa01)](
          BE(0x8b0),
          kM,
        ),
        this[BE(0x16a5)]());
    }
    ["transferValue"](kM, kN) {
      const BF = lI;
      try {
        return this[BF(0x168a)] < kM
          ? BF(0xf90)
          : (this[BF(0x9fe)](kM), kN[BF(0x18e0)](kM), BF(0x14b3));
      } catch (kO) {
        return (console[BF(0x1095)](BF(0x17a1), kO), "Error");
      }
    }
    [lI(0x16a5)]() {
      const BG = lI;
      this[BG(0x110a)][BG(0x415)][BG(0xd7a)](
        BG(0x62d),
        "\u00a7r" + aN[BG(0x14d0)](this[BG(0x168a)]),
      );
    }
  },
  fL = class {
    constructor(kM) {
      const BH = lI;
      ((this[BH(0x110a)] = kM),
        ((this["raceIndex"] =
          eN["getIndex"](kM[BH(0x12ae)]["id"]) ??
          0x0),
        (this[BH(0x1796)] = kM[BH(0x193c)][BH(0x10c1)](BH(0x1911))
          ? BH(0x1012)
          : "male"),
        this[BH(0x1159)]()));
    }
    [lI(0xb9c)] = new Map();
    [lI(0x156c)] = 0x0;
    [lI(0x1796)];
    static [lI(0xfb8)]() {
      const BI = lI;
      let kM = new Set();
      for (let kN of eN["getAll"]()) {
        let kO = kN[BI(0x1842)]()?.[BI(0x1203)]?.[BI(0x7a3)] ?? {};
        Object[BI(0x110e)](kO)["forEach"]((kQ) =>
          kM[BI(0x5bc)](kQ),
        );
      }
      return (kM[BI(0x5bc)](BI(0x1796)), Array[BI(0x4b6)](kM));
    }
    get [lI(0xd2a)]() {
      const BJ = lI;
      return (
        eN["getByIndex"](this[BJ(0x156c)])[
          BJ(0x1842)
        ]()?.[BJ(0x1203)] || {}
      );
    }
    [lI(0x1701)](kM) {
      const BK = lI;
      return this[BK(0xb9c)][BK(0x2f2)](kM) ?? 0x0;
    }
    [lI(0x513)](kM) {
      const BL = lI;
      let { options: kN } = this[BL(0xd2a)];
      return kN?.[kM];
    }
    ["setOptionValue"](kM, kN) {
      const BM = lI;
      if (kM === "gender") {
        this[BM(0xc59)](kN ? "female" : BM(0x28b));
        return;
      }
      let kO = this["getOption"](kM);
      if (!kO) return;
      let kQ =
          kO["type"] === BM(0x1327)
            ? kO[BM(0x10b7)]
            : kO[BM(0x103d)][BM(0x6e9)],
        kR = kN !== 0x0 ? ((kN % kQ) + kQ) % kQ : 0x0;
      if (kO[BM(0x180e)] === "variant")
        try {
          this[BM(0x110a)][BM(0x193c)][BM(0x36a)](
            BM(0x1051) + kO[BM(0x13ec)],
            kR,
          );
        } catch {}
      else
        this[BM(0x110a)]["colors"][BM(0x160f)](
          kO[BM(0x941)],
          kO[BM(0x103d)][kR],
        );
      this[BM(0xb9c)][BM(0xa01)](kM, kR);
    }
    ["reset"]() {
      const BN = lI;
      let { options: kM } = this[BN(0xd2a)];
      if (kM) {
        for (let kN in kM) this[BN(0x1547)](kN, 0x0);
      }
      (this[BN(0xc59)]("male"),
        this["dbePlayer"][BN(0xe3f)][
          "resetAllColors"
        ](),
        this[BN(0xb9c)][BN(0xad4)]());
    }
    [lI(0xc59)](kM) {
      const BO = lI;
      ((this[BO(0x1796)] = kM),
        this[BO(0x110a)][BO(0x193c)][BO(0x36a)](
          "dbe:gender",
          kM === BO(0x28b) ? 0x0 : 0x1,
        ));
      let { options: kN } = this[BO(0xd2a)];
      if (kN) {
        for (let [kO, kQ] of Object[BO(0x1626)](kN))
          kQ[BO(0xa26)] &&
            !kQ[BO(0xa26)][BO(0x608)](kM) &&
            this[BO(0x1547)](kO, 0x0);
      }
    }
    ["load"]() {
      const BP = lI;
      let { options: kM } = this[BP(0xd2a)];
      if (kM)
        for (let kN in kM) {
          let kO = kM[kN];
          if (kO && kO[BP(0x180e)] === BP(0x1327)) {
            let kQ = Number(
              this["dbePlayer"][BP(0x193c)][
                BP(0x10c1)
              ](
                BP(0x1051) +
                  kO["propertyIndex"],
              ) ?? 0x0,
            );
            this[BP(0xb9c)]["set"](kN, kQ);
          }
        }
    }
  };
import { system as fM } from "@minecraft/server";
import {
  EquipmentSlot as fN,
  InputPermissionCategory as fO,
  Player as fP,
  system as fQ,
} from "@minecraft/server";
import {
  InputPermissionCategory as fR,
  system as fS,
} from "@minecraft/server";
var fT = class {
  [lI(0xc0a)](kM) {
    const BQ = lI;
    let kN = kM[BQ(0xd9c)]();
    kN
      ? (!kN[BQ(0x180f)] || !kN[BQ(0x651)]) && kN["exit"]()
      : fW["tryFusion"](kM);
  }
  [lI(0x884)](kM, kN, kO, kQ) {
    const BR = lI;
    let kR = this[
      "createFusionName"
    ](kN[BR(0x6c0)], kO[BR(0x6c0)]);
    (this["setFusion"](kN, kO, {
      "type": kM,
      "compatibility": kQ,
      "fusionName": kR,
      "isController": !0x0,
      "partnerId": kO["id"],
    }),
      this[BR(0x910)](kO, kN, {
        "type": kM,
        "compatibility": kQ,
        "fusionName": kR,
        "isController": !0x1,
        "partnerId": kN["id"],
      }));
  }
  [lI(0x17ed)](kM, kN) {
    const BS = lI;
    let kO =
      kM["slice"](0x0, 0x4) +
      kN["slice"](0x0, 0x4);
    return (kO[0x0][BS(0x6a2)]() +
      kO["slice"](0x1)[BS(0x1925)]())[BS(0xc74)](" ", "");
  }
  [lI(0x910)](kM, kN, kO) {
    const BT = lI;
    let kQ = gk(kM),
      { attributes: kR, data: kS } = kQ;
    (kM[BT(0x36a)](BT(0x8aa), kO["type"]),
      kM[BT(0xfea)](BT(0xd7d) + (kO[BT(0x681)] ? 0x1 : 0x2)),
      kO[BT(0x681)]
        ? ((kQ[BT(0x109d)] = !0x1),
          kM[BT(0x102a)][BT(0x16c)](BT(0xbfc), kM[BT(0x430)]),
          kM[BT(0x102a)][BT(0xf02)](BT(0xdd7), kM[BT(0x430)]))
        : (kM["camera"][BT(0x249)](BT(0x2f7)),
          fS[BT(0xbc4)](
            () =>
              kN[BT(0x1261)](
                "ride @p[name="" +
                  kM["name"] +
                  BT(0xdb1),
              ),
            0xa,
          ),
          cb[BT(0x26d)](kM, {
            "id": BT(0x964),
            "permissionCategories":
              [fR[BT(0x600)]],
          })),
      kS[BT(0xa01)](BT(0x964), kO),
      fS["run"](() => kR[BT(0x10f4)][BT(0xc6d)](BT(0x964))),
      kQ[BT(0x15f7)]());
  }
};
bH["on"](lI(0xb66), ({ dbeEntity: kM }) => {
  const BU = lI;
  if (kM instanceof gj) {
    let kN =
      kM["getCurrentFusion"]();
    kN && kN[BU(0xe9d)]();
  }
});
var fU = new fT(),
  fV = class {
    [lI(0xcea)] = !0x1;
    ["isWearingPotara"](kM) {
      const BV = lI;
      return aM[BV(0xa2f)](kM, fN[BV(0x1722)])?.[BV(0x1350)] === BV(0x1715);
    }
    async ["tryFusion"](kM) {
      const BW = lI;
      let kN = kM["player"];
      if (
        this[
          "checkMetamoranConditions"
        ](kM)
      ) {
        let kO = this[BW(0xc77)](kN);
        if (
          kO &&
          this[
            "checkMetamoranConditions"
          ](gk(kO))
        ) {
          this[BW(0x11e6)](kN, kO);
          return;
        }
      }
      if (this[BW(0x456)](kN)) {
        let kQ = this[BW(0xc77)](kN);
        if (!kQ) return;
        let kR = gk(kQ),
          kS = 0x0;
        for (
          ;
          this[BW(0x1864)](kM) && this[BW(0x1864)](kR) && !(kS >= 0x64);
        ) {
          if (
            k[BW(0x35a)](
              kQ["location"],
              kN[BW(0x430)],
            ) <= 0.1
          ) {
            fU[BW(0x884)](BW(0x87e), kN, kQ, 0x1);
            break;
          }
          (this["moveToward"](kN, kQ[BW(0x430)]),
            await fQ[BW(0xc8e)](0x1),
            kS++);
        }
      }
    }
    [lI(0x8b9)](kM) {
      const BX = lI;
      return (
        !kM[BX(0x130b)] &&
        kM[BX(0x15e7)][BX(0x1045)](
          "metamoran_dance",
        )
      );
    }
    ["checkCompatibility"](
      kM,
      kN,
    ) {
      const BY = lI;
      let kO =
          kM[BY(0x183f)][BY(0x461)][BY(0x740)](BY(0x7d6))?.[BY(0x168a)] ?? 0x0,
        kQ =
          kN[BY(0x183f)]["stats"][BY(0x740)](
            "size",
          )?.["value"] ?? 0x0,
        kR = Math[BY(0x133e)](kO - kQ),
        kS = Math[BY(0x133e)](
          kM[BY(0x193c)][BY(0x430)]["y"] - kN[BY(0x193c)][BY(0x430)]["y"],
        ),
        kT = 0.2,
        kV = 0.0625,
        kW = 0x1 - Math[BY(0x1f5)](kR / kT, 0x1),
        kY = 0x1 - Math[BY(0x1f5)](kS / kV, 0x1);
      return (kW + kY) / 0x2;
    }
    [lI(0x1864)](kM) {
      const BZ = lI;
      return (
        kM[BZ(0x193c)]["isValid"] &&
        !kM[BZ(0x130b)] &&
        this["isWearingPotara"](
          kM[BZ(0x193c)],
        )
      );
    }
    [lI(0xc77)](kM) {
      const C0 = lI;
      return kM[C0(0x102a)]
        [
          "getEntities"
        ]({ "location": kM[C0(0x430)], "maxDistance": 0x5 })
        [C0(0x485)]((kN) => kN instanceof fP && kN !== kM);
    }
    [lI(0x1347)](kM, kN) {
      const C1 = lI;
      let kO = k[C1(0xcdb)](k[C1(0xb0b)](kN, kM[C1(0x430)])),
        kQ = 0.1;
      kM[C1(0xf9b)]({
        "x": kO["x"] * kQ,
        "y": kO["y"] * kQ,
        "z": kO["z"] * kQ,
      });
    }
    ["startMetamoranFusion"](
      kM,
      kN,
    ) {
      const C2 = lI;
      if (this[C2(0xcea)]) return;
      this[C2(0xcea)] = !0x0;
      let kO = kM["location"],
        kQ = k[C2(0xcdb)](kM[C2(0x5c1)]()),
        kR = { "x": 0x0, "y": 0x1, "z": 0x0 },
        kS = k["normalize"](
          k["cross"](kQ, kR),
        ),
        kT = 1.55,
        kV = -0x5,
        kW = 0x1,
        kY = {
          "x": kO["x"] - kS["x"] * kT,
          "y": kO["y"],
          "z": kO["z"] - kS["z"] * kT,
        },
        kZ = {
          "x": kO["x"] + kS["x"] * kT,
          "y": kO["y"],
          "z": kO["z"] + kS["z"] * kT,
        },
        l0 = {
          "x": (kY["x"] + kZ["x"]) / 0x2,
          "y": kO["y"],
          "z": (kY["z"] + kZ["z"]) / 0x2,
        },
        l1 = {
          "x": l0["x"] - kQ["x"] * kV,
          "y": l0["y"] + kW,
          "z": l0["z"] - kQ["z"] * kV,
        },
        l2 = {
          "x": kY["x"] + kQ["x"],
          "y": kY["y"] + kQ["y"],
          "z": kY["z"] + kQ["z"],
        },
        l4 = {
          "x": kZ["x"] + kQ["x"],
          "y": kZ["y"] + kQ["y"],
          "z": kZ["z"] + kQ["z"],
        };
      (kM[C2(0x1543)](kY, {
        "facingLocation": l2,
      }),
        kN[C2(0x1543)](kZ, {
          "facingLocation": l4,
        }),
        kM[C2(0x1733)](C2(0x187b)),
        kN[C2(0x1733)](C2(0xd46)),
        kM[C2(0xe83)][C2(0x249)](bT[C2(0x2af)], {
          "location": l1,
          "facingLocation": l0,
        }),
        kN[C2(0xe83)]["setCamera"](bT[C2(0x2af)], {
          "location": l1,
          "facingLocation": l0,
        }),
        this["setInputLock"](kM, !0x0),
        this[C2(0xcf7)](kN, !0x0),
        fQ[C2(0xbc4)](() => {
          const C3 = C2;
          (kM["camera"][C3(0xad4)](),
            kN[C3(0xe83)][C3(0xad4)](),
            this["setInputLock"](kM, !0x1),
            this[C3(0xcf7)](kN, !0x1),
            (this[C3(0xcea)] = !0x1));
          let l5 = gk(kM),
            l6 = gk(kN),
            l7 = this[C3(0x96a)](l5, l6);
          if (l7 < 0.8) {
            (l5[C3(0x15e7)]
              [
                "getSkill"
              ]("metamoran_dance")
              ?.[C3(0xf13)](),
              l6["skills"]
                [C3(0x143f)](C3(0x9e8))
                ?.[C3(0xf13)]());
            return;
          }
          (kM[C3(0x1543)](l0),
            kN[C3(0x1543)](l0),
            fU[C3(0x884)](C3(0x16ee), kM, kN, l7));
        }, 0x64));
    }
    [lI(0xcf7)](kM, kN) {
      const C4 = lI;
      kN
        ? cb[C4(0x26d)](kM, {
            "id": "fusion_scene",
            "permissionCategories":
              [
                fO["Camera"],
                fO["Movement"],
              ],
          })
        : cb[C4(0x14bc)](kM, C4(0x2f6));
    }
  },
  fW = new fV(),
  fX = class {
    constructor(kM) {
      const C5 = lI;
      ((this[C5(0x110a)] = kM),
        (this[C5(0x114c)] = this["dbePlayer"][
          C5(0x6b3)
        ][C5(0x2f2)](C5(0x964))));
    }
    [lI(0x114c)];
    get [lI(0x17e2)]() {
      const C6 = lI;
      return this[C6(0x114c)][C6(0x17e2)];
    }
    get ["isController"]() {
      const C7 = lI;
      return this["fusionData"][C7(0x681)];
    }
    get [lI(0x651)]() {
      const C8 = lI;
      return this[C8(0x180e)] === "metamoran"
        ? this[C8(0x110a)][C8(0x15e7)][C8(0x1045)](C8(0x9e8))
        : fW[C8(0x456)](this[C8(0x110a)][C8(0x193c)]);
    }
    get [lI(0x6c0)]() {
      const C9 = lI;
      return this[C9(0x114c)][C9(0x16ea)];
    }
    get [lI(0x948)]() {
      const Cb = lI;
      return this["fusionData"][Cb(0x948)];
    }
    get [lI(0x180f)]() {
      const Cc = lI;
      let { dimension: kM } = this[Cc(0x110a)][Cc(0x193c)];
      for (let kN of kM[Cc(0xcfb)]())
        if (kN["id"] === this[Cc(0x948)])
          return gk(kN)[Cc(0xd9c)]()?.[Cc(0x948)] ===
            this[Cc(0x110a)][Cc(0x193c)]["id"]
            ? kN
            : void 0x0;
    }
    get ["type"]() {
      const Cf = lI;
      return this[Cf(0x114c)][Cf(0x180e)];
    }
    async [lI(0xe9d)]() {
      const Cg = lI;
      let {
        attributes: kM,
        data: kN,
        player: kO,
        skills: kQ,
        transformations: kR,
      } = this["dbePlayer"];
      (kN[Cg(0x474)](Cg(0x964)),
        kO["setProperty"](
          Cg(0x8aa),
          Cg(0x108c),
        ),
        kO[Cg(0xfea)](Cg(0x47e)),
        kQ[Cg(0x142e)](),
        kR[Cg(0x1742)](),
        kM[Cg(0x10f4)][Cg(0x4ee)](Cg(0x964)),
        this[Cg(0x681)] ||
          (kO[Cg(0xe83)][Cg(0xad4)](),
          cb[Cg(0x14bc)](kO, Cg(0x964)),
          fM[Cg(0x13f2)](() => kO[Cg(0x1261)](Cg(0x1020)))),
        this["dbePlayer"][Cg(0x15f7)](),
        (this[Cg(0x110a)][Cg(0x109d)] = kR[Cg(0xf93)][Cg(0x109d)]),
        await fM[Cg(0xc8e)](0x32));
    }
  };
import { system as fY } from "@minecraft/server";
bH["on"](lI(0x42a), ({ quest: kM }) => {
  const Ch = lI;
  if (kM["id"] === Ch(0xce3)) {
    let kN = [
      {
        "translate":
          "tutorial.message.npc_1",
      },
      {
        "translate":
          "tutorial.message.npc_2",
      },
      {
        "translate":
          "tutorial.message.npc_3",
      },
      { "translate": Ch(0xcc7) },
    ];
    fY[Ch(0xbc4)](() => {
      const Cj = Ch;
      aQ[Cj(0x4ae)](kM[Cj(0x110a)][Cj(0x193c)], kN, {
        "delayBetweenMessages": 0x50,
      });
    }, 0x28);
  }
});
var fZ = class {
    constructor(kM) {
      const Ck = lI;
      ((this[Ck(0x110a)] = kM),
        ((this[Ck(0x18b8)] = kM["data"][Ck(0x2f2)](
          "quests_info",
        ) || {
          "quests": [],
          "completedQuests": [],
          "mainSagaRestartCount": 0x0,
        }),
        fY[Ck(0x13f2)](() => {
          const Cm = Ck;
          (this["loadQuests"](),
            kM[Cm(0x230)](() => this[Cm(0x6b4)](), 0x32));
        })));
    }
    [lI(0x18b8)];
    [lI(0x21d)] = new Map();
    get ["mainSagaRestartCount"]() {
      const Cp = lI;
      return this[Cp(0x18b8)][Cp(0x1246)];
    }
    set [lI(0x1246)](kM) {
      const Cq = lI;
      ((this[Cq(0x18b8)][
        "mainSagaRestartCount"
      ] = kM),
        this["saveProgress"]());
    }
    async [lI(0x57c)](kM) {
      const Cu = lI;
      if (!this[Cu(0x784)](kM)) {
        let kN = cA[Cu(0x182c)](kM);
        if (kN) {
          let kO = kN[Cu(0x180e)] === Cu(0xb9d) ? fF : fE,
            kQ = new kO(kN, this[Cu(0x110a)]["quests"]);
          return kQ[Cu(0x109b)] &&
            !(await fC(
              this[Cu(0x110a)][Cu(0x193c)],
              Cu(0xbaa),
              kQ[Cu(0xfa5)](),
            ))
            ? void 0x0
            : (this["dbePlayer"][Cu(0x193c)][
                Cu(0xd77)
              ]({
                "rawtext": [
                  {
                    "translate": Cu(0x705),
                    "with": {
                      "rawtext": [
                        {
                          "translate": kQ[Cu(0x415)],
                        },
                      ],
                    },
                  },
                ],
              }),
              !this[Cu(0x593)](kQ[Cu(0x180e)]) &&
                kQ["autoStart"] &&
                !kQ[Cu(0x387)] &&
                kQ[Cu(0xf73)](),
              this[Cu(0x21d)][Cu(0xa01)](kM, kQ),
              this["saveProgress"](),
              kQ);
        } else throw new Error(Cu(0xf01) + kM + Cu(0x70d));
      }
    }
    ["deleteQuest"](kM, kN = !0x1) {
      const Cv = lI;
      let kO = this[Cv(0x21d)]["get"](kM);
      if (kO) {
        kN && this[Cv(0x18b8)][Cv(0xe8b)]["push"](kM);
        for (let kQ of kO[Cv(0x6e2)]()) kQ[Cv(0x56f)]();
        (this[Cv(0x21d)][Cv(0x474)](kM), this[Cv(0x37f)]());
      }
    }
    [lI(0x10df)](kM) {
      const Cw = lI;
      let kN = [],
        kO =
          this[
            "getActiveQuests"
          ]();
      for (let kQ of kO) {
        if (!kM && kQ[Cw(0x8eb)]) continue;
        let kR = kQ[Cw(0xa3d)]()[Cw(0x109c)];
        kR &&
          kN[Cw(0xfef)](
            { "translate": kQ[Cw(0x415)] },
            ...kR,
            { "text": "

" },
          );
      }
      return { "rawtext": kN };
    }
    [lI(0x13bf)]() {
      const Cx = lI;
      return this[Cx(0x99c)]()["filter"](
        ({ isStarted: kM }) => kM,
      );
    }
    [lI(0x99c)]() {
      const Cy = lI;
      return [...this[Cy(0x21d)][Cy(0x4f0)]()];
    }
    [lI(0x5fb)]() {
      const Cz = lI;
      return this["questsInfo"][Cz(0xe8b)];
    }
    ["hasActiveQuestOfType"](
      kM,
    ) {
      const CA = lI;
      return this[
        "getActiveQuests"
      ]()[CA(0xef4)](({ type: kN }) => kN !== CA(0x418) && kN === kM);
    }
    [lI(0x784)](kM) {
      const CB = lI;
      return this["questsMap"][CB(0x184f)](kM);
    }
    [lI(0x891)]() {
      const CC = lI;
      for (let kM of this[CC(0x18b8)][CC(0x17dd)])
        if (
          !this["questsMap"][CC(0x184f)](
            kM["id"],
          )
        ) {
          let kN = cA[CC(0x182c)](kM["id"]);
          if (kN) {
            let kO = kN[CC(0x180e)] === CC(0xb9d) ? fF : fE,
              kQ = new kO(kN, this[CC(0x110a)][CC(0x17dd)], kM);
            this["questsMap"][CC(0xa01)](
              kQ["id"],
              kQ,
            );
          }
        }
    }
    [lI(0x37f)]() {
      const CD = lI;
      ((this["questsInfo"][
        "quests"
      ] = this[CD(0x99c)]()[CD(0x186b)]((kM) =>
        kM["getProgress"](),
      )),
        this[CD(0x110a)]["data"][CD(0xa01)](
          CD(0x52f),
          this["questsInfo"],
        ));
    }
    [lI(0x6b4)]() {
      const CE = lI;
      let kM = this[CE(0x13bf)]();
      for (let kN of kM) {
        for (let kO of kN[
          "getInProgressObjectives"
        ]())
          kO[CE(0x10ed)]();
        kN[CE(0x39f)]() && kN[CE(0xf0e)]();
      }
    }
  },
  g0 = class {
    constructor(kM) {
      const CF = lI;
      this[CF(0x110a)] = kM;
    }
    [lI(0xd57)] = new Set();
    ["addIcon"](kM) {
      const CG = lI;
      this[CG(0xd57)][CG(0x184f)](kM) || this[CG(0xd57)][CG(0x5bc)](kM);
    }
    [lI(0x11dd)](kM) {
      const CH = lI;
      this[CH(0xd57)]["has"](kM) && this[CH(0xd57)][CH(0x474)](kM);
    }
    [lI(0x1193)]() {
      const CI = lI;
      let { skills: kM, transformations: kN } = this[CI(0x110a)],
        { currentTransformation: kO } = kN,
        kQ = this["dbePlayer"][CI(0xd9c)](),
        kR = {
          "moon": cv["check"](
            {
              "race": CI(0x1645),
              "timeOfDay": CI(0x101c),
            },
            this[CI(0x110a)],
          ),
          "metamoran_fusion":
            kQ?.[CI(0x180e)] === CI(0x16ee),
          "potara_fusion":
            kQ?.[CI(0x180e)] === CI(0x87e),
        };
      kO["showHudIcon"] &&
        this[CI(0x24e)](kO["id"]);
      for (let kS of kM[CI(0x1778)](CI(0x17ff)))
        kS[CI(0x12f1)] && kS[CI(0x1710)]
          ? this[CI(0x24e)](kS["id"])
          : this[CI(0x11dd)](kS["id"]);
      for (let kT in kR) kR[kT] ? this[CI(0x24e)](kT) : this[CI(0x11dd)](kT);
      this[CI(0xdc3)]();
    }
    [lI(0xdc3)]() {
      const CJ = lI;
      for (let kM = 0x0; kM < 0x4; kM++) {
        let kN = CJ(0x262) + kM,
          kO = [...this[CJ(0xd57)][CJ(0x4f0)]()][kM];
        this["dbePlayer"]["title"][
          CJ(0xa01)
        ](kN, kO);
      }
    }
  },
  g1 = class {
    constructor(kM) {
      ((this["dbePlayer"] = kM),
        kM["runInterval"](
          () => this["load"](),
          0x5,
        ));
    }
    [lI(0x1bb)] = new Map();
    [lI(0x177b)] = new Map();
    [lI(0xd7a)](kM, kN) {
      const CK = lI;
      this[
        "subtitlesQueueMap"
      ][CK(0xa01)](kM, kN ?? " ");
    }
    [lI(0xa01)](kM, kN) {
      const CL = lI;
      kN === void 0x0
        ? this[CL(0x1bb)]["delete"](kM)
        : this["titlesMap"][CL(0xa01)](
            kM,
            kM + ":" + kN,
          );
    }
    [lI(0x1159)]() {
      const CM = lI;
      if (
        this[
          "subtitlesQueueMap"
        ][CM(0x7d6)]
      ) {
        let [kM, kN] = this[CM(0x177b)][CM(0x1626)]()[CM(0x105e)]()[CM(0x168a)];
        (this["dbePlayer"][
          "player"
        ][CM(0x1301)][
          "updateSubtitle"
        ](kM + ":" + kN),
          this[CM(0x177b)]["delete"](kM));
      }
      if (this[CM(0x1bb)][CM(0x7d6)]) {
        let kO = [...this[CM(0x1bb)]["values"]()];
        this[CM(0x110a)]["player"][
          "onScreenDisplay"
        ][CM(0xea8)](kO["join"](""), {
          "fadeInDuration": 0x0,
          "fadeOutDuration": 0x0,
          "stayDuration": 0x0,
        });
      }
    }
  };
import {
  EquipmentSlot as g2,
  Player as g3,
} from "@minecraft/server";
var g4 = 0xea60,
  g5 = class {
    constructor(kM) {
      const CN = lI;
      this[CN(0x110a)] = kM;
    }
    [lI(0x67e)] = new WeakMap();
    get ["canSenseKi"]() {
      const CO = lI;
      return (
        this[CO(0x110a)][CO(0x15e7)][CO(0x6fa)](CO(0x213)) ||
        !!this[
          "hasKiDetectorEquipped"
        ]()
      );
    }
    get [lI(0x17b9)]() {
      const CP = lI;
      if (this[CP(0x16ef)]()) return 0x5;
      let { skills: kM } = this[CP(0x110a)];
      return kM[CP(0x143f)](CP(0x213))?.["level"] ?? 0x0;
    }
    [lI(0x16ef)]() {
      const CQ = lI;
      return aM[CQ(0xa2f)](
        this[CQ(0x110a)][CQ(0x193c)],
        g2["Head"],
      )?.[CQ(0x16c4)](CQ(0x111e));
    }
    [lI(0xb04)]() {
      const CR = lI;
      let { attributes: kM } = this["dbePlayer"],
        { battlePower: kN } = kM,
        kO = Date[CR(0x18d5)](),
        kQ = {
          "location":
            this[CR(0x110a)][CR(0x193c)][CR(0x430)],
          "maxDistance":
            this[CR(0x17b9)] * 25.6,
          "excludeFamilies": [
            CR(0x24d),
          ],
        };
      for (let kR of this["dbePlayer"][CR(0x193c)][
        CR(0x102a)
      ][CR(0x400)](kQ)) {
        let kS = fy(kR);
        if (
          !kS ||
          !kS[CR(0x2f4)] ||
          kR === this[CR(0x110a)][CR(0x193c)] ||
          (kS instanceof gj && kS[CR(0xb5c)])
        )
          continue;
        let { battlePower: kT } = kS[CR(0x183f)],
          kV = this[CR(0x67e)]["get"](kR) ?? 0x0;
        return (
          kT > kN &&
            kO - kV >= g4 &&
            (this[
              "scannedEntities"
            ][CR(0xa01)](kR, kO),
            this[CR(0x16ef)]()
              ? this["dbePlayer"][
                  "player"
                ][CR(0x16c)](CR(0x140a))
              : this["dbePlayer"][CR(0x193c)][
                  "playSound"
                ](CR(0xafc))),
          kR
        );
      }
    }
    ["getDescription"](kM) {
      const CS = lI;
      let kN = [];
      if (d8(kM)) {
        let kO = fy(kM);
        if (kO) {
          let { kiSenseLevel: kQ } = this,
            kR = aN["shortenNumber"](
              kO[CS(0x183f)][CS(0x622)],
            ),
            kS =
              kM instanceof g3
                ? kM["name"]
                : "entity." +
                  kM[CS(0x1350)] +
                  ".name",
            kT =
              kQ >= 0x2
                ? kO["health"][CS(0x105f)] +
                  CS(0x498) +
                  kO[CS(0x826)][CS(0x1e3)]
                : "",
            kV = kQ >= 0x4 ? CS(0x4e2) + kR : "";
          kN[CS(0xfef)](
            { "text": CS(0x613) },
            { "translate": "" + kS },
            { "text": CS(0x7f4) },
            { "text": "" + kT + kV + "\u00a7r" },
          );
        }
      }
      return { "rawtext": kN };
    }
  },
  g6 = class extends ej {
    constructor(kM) {
      const CT = lI;
      (super(CT(0x12ad), kM[CT(0x6b3)]),
        (this[CT(0x110a)] = kM),
        (this["isInteger"] = !0x1));
    }
    [lI(0xf4b)](kM) {
      const CU = lI;
      return this[CU(0x105f)] < kM
        ? (this[CU(0x110a)][CU(0x193c)][CU(0xd77)]({
            "translate": CU(0xa31),
          }),
          !0x1)
        : (this["removeCurrent"](kM),
          !0x0);
    }
  };
import { CONFIG as g7 } from "./config/config.js";
import { system as g8 } from "@minecraft/server";
var g9 = class {
  constructor(kM) {
    const CV = lI;
    ((this[CV(0x110a)] = kM),
      (this[CV(0x1097)] = kM[CV(0x6b3)]["get"](CV(0x15b4)) || {
        "level": g7[CV(0xb4a)][CV(0x1851)],
        "points": g7[CV(0xb4a)][CV(0x85b)],
      }));
  }
  [lI(0x1097)];
  get [lI(0x730)]() {
    const CW = lI;
    return this[CW(0x1097)][CW(0x15b4)];
  }
  get ["currentPoints"]() {
    const CX = lI;
    return this["levelData"][CX(0x1607)];
  }
  [lI(0x2f3)](kM) {
    const CY = lI;
    let kN =
      kM *
      this[CY(0x110a)][
        "trainingMultiplier"
      ] *
      g7["REWARD_MODIFIERS"][
        CY(0xbea)
      ];
    this[CY(0x435)](kN);
  }
  [lI(0x435)](kM) {
    const CZ = lI;
    ((this[CZ(0x1097)][CZ(0x1607)] += Math["floor"](kM)),
      this[CZ(0xb2e)] >= this[CZ(0x12bb)]() &&
        this["updateLevel"](),
      this[CZ(0x475)]());
  }
  ["updateLevel"]() {
    const D0 = lI;
    let { player: kM, trainingPoints: kN } = this[D0(0x110a)];
    for (; this[D0(0xb2e)] >= this[D0(0x12bb)](); )
      ((this["levelData"][D0(0x1607)] -=
        this[D0(0x12bb)]()),
        this[D0(0x1097)][D0(0x15b4)]++,
        kN[D0(0x8f5)](g7[D0(0xb4a)][D0(0xa05)]));
    g8[D0(0x13f2)](() => {
      const D1 = D0;
      (kM[D1(0x16c)]("ui.level_up"),
        kM["sendMessage"]({
          "translate": D1(0x167f),
          "with": [
            this["currentLevel"][
              D1(0x1231)
            ](),
          ],
        }));
    });
  }
  [lI(0x12bb)]() {
    const D2 = lI;
    return this[D2(0x730)] * g7[D2(0xb4a)][D2(0x1274)];
  }
  [lI(0x545)](kM) {
    const D3 = lI;
    if (typeof kM != D3(0x807))
      throw new TypeError(
        "O valor precisa ser um n\u00famero.",
      );
    if (isNaN(kM))
      throw new TypeError(
        "O valor fornecido n\u00e3o \u00e9 um n\u00famero v\u00e1lido.",
      );
    ((this["levelData"]["level"] =
      kM),
      this[D3(0x475)]());
  }
  [lI(0x475)]() {
    const D4 = lI;
    this["dbePlayer"][D4(0x6b3)][D4(0xa01)](
      D4(0x15b4),
      this[D4(0x1097)],
    );
  }
};
import { CONFIG as gb } from "./config/config.js";
import { system as gc } from "@minecraft/server";
var gf = class extends cw {
    constructor(kM) {
      super(kM);
    }
    [lI(0x561)]() {
      const D5 = lI;
      return {
        "rawtext": [
          {
            "translate": D5(0x564),
            "with": ["" + this[D5(0x17f9)]],
          },
        ],
      };
    }
    ["getRewardMessage"]() {
      const D6 = lI;
      return {
        "translate": D6(0x1504),
        "with": ["" + this[D6(0x17f9)]],
      };
    }
    [lI(0xeec)](kM) {
      const D7 = lI;
      let { trainingPoints: kN } = kM;
      kN[D7(0x8f5)](this["amount"]);
    }
  },
  gg = 0x1,
  gh = class {
    constructor(kM) {
      const D8 = lI;
      ((this["dbePlayer"] = kM),
        (this[D8(0x6b3)] = kM[D8(0x6b3)][D8(0x2f2)](
          "concentration_training",
        ) || {
          "highScore": 0x0,
          "remainingAttempts": 0x3,
        }));
    }
    [lI(0x6b3)];
    [lI(0x7a2)] = new Set();
    [lI(0xfb0)] = 0x0;
    [lI(0x557)] = !0x1;
    get [lI(0x144a)]() {
      const D9 = lI;
      return this[D9(0x6b3)][D9(0x144a)];
    }
    get [lI(0x1609)]() {
      const Db = lI;
      return Math[Db(0x1498)](this["score"] / 0x5);
    }
    get [lI(0x9cc)]() {
      const Dc = lI;
      return i(
        Math[Dc(0x1498)](0x14 - this["score"] / 0x5),
        0x1,
        0x14,
      );
    }
    ["checkAndUpdateAttempts"]() {
      const Df = lI;
      let { cooldowns: kM } = this["dbePlayer"],
        kN = kM[Df(0x27a)](Df(0x13a6));
      kN
        ? kN[Df(0x922)]() &&
          (kM[Df(0x43c)](Df(0x13a6)),
          (this[Df(0x6b3)][Df(0x144a)] = 0x3),
          this[Df(0x475)]())
        : this[Df(0x144a)] <= 0x0 &&
          kM[Df(0x1602)](
            "concentration_training",
            gb[Df(0x9bb)],
          );
    }
    [lI(0x5c2)](kM) {
      const Dg = lI;
      if (!kM[Dg(0x651)]) return;
      let { dimension: kN, location: kO } = kM,
        kQ = kM["getProperty"](
          "dbe:color",
        );
      if (kQ === 0x0) {
        ((this[Dg(0xfb0)] += 0x1),
          kN["playSound"](Dg(0x1622), kO, {
            "pitch": 1.7,
          }));
        return;
      }
      if (
        (kQ === 0x1 &&
          ((this["score"] = Math["max"](
            this[Dg(0xfb0)] - 0x1,
            0x0,
          )),
          aM[Dg(0xaba)](
            this["dbePlayer"][Dg(0x193c)],
            0.1,
            0.1,
          ),
          kN[Dg(0x16c)](Dg(0x1622), kO, { "pitch": 1.5 })),
        kQ === 0x2)
      ) {
        (this[Dg(0xbda)](),
          kN[Dg(0x16c)](Dg(0x1622), kO, { "pitch": 0.8 }));
        return;
      }
      kM["remove"]();
    }
    [lI(0x9ce)]() {
      const Dh = lI;
      ((this[Dh(0x557)] = !0x0),
        --this[Dh(0x6b3)][Dh(0x144a)],
        this[Dh(0x1935)](),
        this[Dh(0x475)]());
      let kM = this["dbePlayer"][Dh(0x230)](() => {
        const Dj = Dh;
        if (!this[Dj(0x557)]) {
          gc[Dj(0x468)](kM);
          return;
        }
        gc["currentTick"] % this[Dj(0x9cc)] ===
          0x0 && this["updateOrbs"]();
      });
    }
    [lI(0xbda)]() {
      const Dk = lI;
      (this[Dk(0xfb0)] >
        this[Dk(0x6b3)]["highScore"] &&
        (this[Dk(0x6b3)][Dk(0x1497)] = this["score"]),
        this[Dk(0xeec)](),
        (this["score"] = 0x0),
        (this[Dk(0x557)] = !0x1),
        this[Dk(0x146d)](),
        this[Dk(0x8f1)](),
        this[Dk(0x475)]());
    }
    [lI(0x561)]() {
      const Dm = lI;
      return {
        "rawtext": [
          {
            "translate": Dm(0x16ff),
            "with": {
              "rawtext": [
                { "text": this[Dm(0xfb0)] + "
" },
                { "text": this[Dm(0x1609)] + " " },
                { "text": "
" },
                { "text": "" + this[Dm(0x144a)] },
              ],
            },
          },
        ],
      };
    }
    [lI(0xeec)]() {
      const Dp = lI;
      let kM = new gf({
        "type":
          "training_points",
        "amount": this[Dp(0x1609)],
      });
      (kM["grantReward"](this[Dp(0x110a)]),
        this[Dp(0x110a)][Dp(0x193c)][Dp(0xd77)](kM[Dp(0x17f4)]()));
    }
    [lI(0x8f1)]() {
      const Dq = lI;
      (this[Dq(0x7a2)][Dq(0xcde)]((kM) => {
        kM["isValid"] && kM["remove"]();
      }),
        this[Dq(0x7a2)][Dq(0xad4)]());
    }
    [lI(0x475)]() {
      const Du = lI;
      this["dbePlayer"][Du(0x6b3)]["set"](
        Du(0x13a6),
        this[Du(0x6b3)],
      );
    }
    async [lI(0x13b6)](kM = 0x1, kN) {
      const Dv = lI;
      for (let kO = 0x0; kO < kM; kO++) {
        let kQ = this[Dv(0x110a)][Dv(0x193c)][Dv(0x5c1)]();
        kQ = k[Dv(0xcdb)]({
          "x": kQ["x"],
          "y": 0x0,
          "z": kQ["z"],
        });
        let kR = k[Dv(0xffd)](kQ, gg + 0x1),
          kS = k[Dv(0x5bc)](
            this[Dv(0x110a)]["player"][Dv(0x430)],
            kR,
          ),
          kT = new l(
            aN["random"](-gg, gg),
            aN[Dv(0xa6b)](0x1, 0x2),
            aN[Dv(0xa6b)](-gg, gg),
          ),
          kV = k[Dv(0x5bc)](kS, kT),
          kW = this[Dv(0x110a)][Dv(0x193c)][Dv(0x102a)][
            "spawnEntity"
          ](
            "dbe:training_orb",
            kV,
          );
        (kW[Dv(0xf9b)](
          new l(aN[Dv(0xa6b)](0x0, 0.01), 0x0, aN[Dv(0xa6b)](0x0, 0.01)),
        ),
          kW[Dv(0x36a)](Dv(0xd40), kN),
          this[Dv(0x7a2)][Dv(0x5bc)](kW),
          this[Dv(0x110a)][Dv(0x193c)][Dv(0x102a)][Dv(0x16c)](Dv(0x1622), kV, {
            "pitch": 0x3,
          }),
          await gc["waitTicks"](0x2));
      }
    }
    [lI(0x1935)]() {
      const Dw = lI;
      (this[Dw(0x8f1)](),
        this[Dw(0x13b6)](0x1, 0x0),
        this["spawnOrb"](0x2, 0x1),
        this["spawnOrb"](0x2, 0x2));
    }
  },
  gj = class extends fx {
    constructor(kM) {
      const Dx = lI;
      (super(kM),
        (this[Dx(0x193c)] = kM),
        ((this["entity"] = kM),
        (this[Dx(0x8e5)] = bB(kM, Dx(0xd54))),
        kM["triggerEvent"](Dx(0x164a)),
        cf[Dx(0xbd2)](this),
        this["updateNameTag"](),
        this[Dx(0x1894)] && this[Dx(0x164c)](!0x1),
        kM[Dx(0x6c0)] === "About04" &&
          this[Dx(0xdf6)]["activateCode"](
            Dx(0xccf),
          )));
    }
    ["entity"];
    [lI(0x8e5)];
    [lI(0x365)];
    [lI(0xb8f)];
    ["_masterManager"];
    ["_playerCustomization"];
    [lI(0x121b)];
    [lI(0xdc2)];
    [lI(0xca4)];
    [lI(0x12ce)];
    ["_title"];
    [lI(0x12ea)];
    ["_zLevel"];
    [lI(0x10ae)];
    [lI(0x83a)];
    get [lI(0x1423)]() {
      const Dy = lI;
      return (
        this[Dy(0x365)] || (this[Dy(0x365)] = new gh(this)),
        this[Dy(0x365)]
      );
    }
    get [lI(0xb69)]() {
      const Dz = lI;
      return (
        this["_kiSense"] ||
          (this[Dz(0xb8f)] = new g5(this)),
        this["_kiSense"]
      );
    }
    get [lI(0x770)]() {
      const DA = lI;
      return (
        this[DA(0x2d9)] || (this[DA(0x2d9)] = new fH(this)),
        this["_masterManager"]
      );
    }
    get [lI(0x1027)]() {
      const DB = lI;
      return (
        this[
          "_playerCustomization"
        ] || (this[DB(0x403)] = new fL(this)),
        this[DB(0x403)]
      );
    }
    get ["quests"]() {
      const DC = lI;
      return (
        this[DC(0x121b)] || (this[DC(0x121b)] = new fZ(this)),
        this["_quests"]
      );
    }
    get ["race"]() {
      const DD = lI;
      return (
        this[DD(0x96c)] || this["loadRace"](),
        this[DD(0x96c)]
      );
    }
    get [lI(0xdf6)]() {
      const DE = lI;
      return (
        this[DE(0xdc2)] || (this[DE(0xdc2)] = new cj(this)),
        this[DE(0xdc2)]
      );
    }
    get ["skillsContainer"]() {
      const DF = lI;
      return (
        this[DF(0xca4)] ||
          ((this[DF(0xca4)] = new dL(this)),
          this[DF(0xca4)][
            "updateSideBar"
          ]()),
        this[DF(0xca4)]
      );
    }
    get ["statusIndicator"]() {
      const DG = lI;
      return (
        this[DG(0x12ce)] || (this[DG(0x12ce)] = new g0(this)),
        this[DG(0x12ce)]
      );
    }
    get [lI(0x415)]() {
      const DH = lI;
      return (
        this["_title"] || (this[DH(0x2bd)] = new g1(this)),
        this[DH(0x2bd)]
      );
    }
    get ["trainingPoints"]() {
      const DI = lI;
      return (
        this["_trainingPoints"] ||
          (this[
            "_trainingPoints"
          ] = new g6(this)),
        this[DI(0x12ea)]
      );
    }
    get [lI(0x9a0)]() {
      const DJ = lI;
      return (
        this[DJ(0x724)] ||
          (this["_zLevel"] = new g9(this)),
        this[DJ(0x724)]
      );
    }
    get [lI(0x8b0)]() {
      const DK = lI;
      return (
        this[DK(0x10ae)] || (this[DK(0x10ae)] = new fK(this)),
        this[DK(0x10ae)]
      );
    }
    get ["hasInitialized"]() {
      const DL = lI;
      return !!this[DL(0x6b3)][DL(0x2f2)](DL(0x8db));
    }
    get [lI(0xb5c)]() {
      const DM = lI;
      let kM = this[DM(0xd9c)](),
        kN = kM ? kM[DM(0x681)] === !0x1 : !0x1,
        kO = this[DM(0x193c)][DM(0x5c7)]() === bN[DM(0x16bb)];
      return this[DM(0x1894)] || kN || kO;
    }
    get [lI(0x109d)]() {
      const DN = lI;
      return !!this[DN(0x193c)]["getProperty"](
        "dbe:is_armor_visible",
      );
    }
    set [lI(0x109d)](kM) {
      const DO = lI;
      this[DO(0x193c)][DO(0x36a)](
        "dbe:is_armor_visible",
        kM,
      );
    }
    get [lI(0x11ba)]() {
      const DP = lI;
      return [bN[DP(0x157b)], bN["Survival"]][
        DP(0x608)
      ](this[DP(0x193c)][DP(0x5c7)]());
    }
    get [lI(0x130b)]() {
      return !!this[
        "getCurrentFusion"
      ]();
    }
    [lI(0xd9c)]() {
      const DQ = lI;
      if (this[DQ(0x6b3)][DQ(0x184f)](DQ(0x964))) return new fX(this);
    }
    [lI(0x207)]() {
      const DR = lI;
      return aM[DR(0xa2f)](this[DR(0xf95)], bM["Offhand"]);
    }
    [lI(0x18a5)]() {
      const DS = lI;
      if (this[DS(0x1894)]) return;
      (this["setKnockoutState"](
        !0x0,
      ),
        this[DS(0x3a6)][DS(0x1742)](),
        this[DS(0x15e7)][DS(0x142e)]());
      let kM = this["runInterval"](() => {
        const DT = DS;
        this[DT(0x826)][DT(0x5b1)] >= 0xf &&
          (this[DT(0x164c)](!0x1), this[DT(0x468)](kM));
      }, 0x14);
    }
    async ["initialize"]() {
      const DU = lI;
      let { quests: kM } = this,
        kN = cA[DU(0x4c3)](0x0, cy["Main"]);
      (kN && kM[DU(0x57c)](kN["id"]),
        this[DU(0x15e7)][DU(0x75e)](),
        this[
          "recoverConstitution"
        ](),
        this[DU(0x6b3)][DU(0xa01)](DU(0x8db), !0x0),
        c4["displayForm"](
          this["player"],
          DU(0x231),
        ));
    }
    ["reset"]() {
      const DV = lI;
      bP[DV(0x13f2)](() => {
        const DW = DV;
        let kM = [
          DW(0x1621),
          DW(0x10bf),
          DW(0xcc8),
          DW(0x12a1),
          "dbe:customization_1",
          "dbe:customization_2",
          "dbe:customization_3",
          DW(0x208),
          "dbe:ki_attack_color_1",
          DW(0x10f5),
          "dbe:aura_sound",
          DW(0xadb),
          DW(0x7cc),
          DW(0x6df),
          "dbe:dragon_radar_location",
          DW(0x8aa),
          DW(0x1911),
          DW(0x769),
          "dbe:is_armor_visible",
          DW(0xabe),
          "dbe:is_defending",
          DW(0x123c),
          "dbe:is_knocked_out",
          "dbe:kaioken",
          "dbe:ki_scythe",
          "dbe:race",
          DW(0x5a4),
          DW(0xd8e),
          DW(0x18e4),
        ];
        for (let kN of kM) this["entity"][DW(0x3a2)](kN);
        for (let kO of this[DW(0x193c)][DW(0x1412)]())
          kO["startsWith"](DW(0x15b2)) &&
            this[DW(0x193c)][DW(0x13fe)](kO);
        (this["data"]["clear"](),
          fx[DW(0x3f0)](this[DW(0x193c)]));
      });
    }
    [lI(0x1415)](kM) {
      const DX = lI;
      let kN = eN[DX(0x2f2)](kM)?.[DX(0x1842)]();
      if (kN) {
        ((this[DX(0x96c)] = new eO(kN)),
          this["attributes"][DX(0x10f4)][
            DX(0x3dc)
          ](),
          this["attributes"][DX(0x10f4)][
            DX(0x41a)
          ](),
          this[DX(0x183f)]["modifiers"][
            "applyRacialModifiers"
          ](),
          this[DX(0x3a6)][DX(0x1375)](),
          this[DX(0x15e7)][DX(0x142e)]());
        for (let kO of this[DX(0x96c)][DX(0x1284)])
          this[DX(0x15e7)][DX(0x13bc)](kO);
        bP[DX(0x13f2)](() => {
          const DY = DX;
          (this[DY(0xf95)][DY(0x36a)](DY(0x30d), kM),
            (this[
              "playerCustomization"
            ][DY(0x156c)] = eN[DY(0xddb)](kM) ?? 0x0));
        });
      } else throw new eL(kM);
    }
    ["spawnShadowDummy"]() {
      const DZ = lI;
      let kM = this[DZ(0x193c)][DZ(0x102a)][DZ(0x1490)](
          DZ(0x58a),
          this[DZ(0x193c)]["location"],
        ),
        kN = fy(kM);
      if (kN) {
        let kO = this["ki"][DZ(0xa8b)]();
        kN["ki"][
          "setCurrentAura"
        ](kO);
        for (let kR of kN["attributes"][
          DZ(0x18a2)
        ]()) {
          let kS = this[DZ(0x183f)][DZ(0x4e0)](kR["id"]);
          kR["setValue"](
            kS?.["modifiedValue"] ?? 0x1,
          );
        }
        let kQ = this[DZ(0x193c)][DZ(0x5c1)]();
        ((kM[DZ(0x9f3)] = this["player"][DZ(0x9f3)]),
          kM[DZ(0x396)](
            { "x": kQ["x"] * 0x5, "z": kQ["z"] * 0x5 },
            0x0,
          ));
      }
      return kM;
    }
    ["teleportToSpawnPoint"]() {
      const E0 = lI;
      let kM = b5[E0(0x14b7)]["overworld"],
        kN = this[E0(0x193c)][E0(0x3fd)]() || bQ[E0(0x852)](),
        kO =
          kM["getTopmostBlock"](
            kN,
          );
      if (kO) {
        let kQ = {
          "x": kO["x"],
          "y": kO["y"] + 0x1,
          "z": kO["z"],
        };
        this["player"][E0(0x1543)](kQ, {
          "dimension": kM,
        });
      }
    }
    [lI(0x15f7)]() {
      const E1 = lI;
      let kM = this[E1(0xdf6)][E1(0x12e4)](E1(0x2e5)) ? E1(0x119c) : "",
        kN = this[E1(0xd9c)](),
        kO = kN ? kN[E1(0x6c0)] : this["player"][E1(0x6c0)];
      bP[E1(0x13f2)](
        () => (this[E1(0x193c)]["nameTag"] = "" + kO + kM),
      );
    }
    ["updateTrainingWeight"]() {
      const E2 = lI;
      let kM = this[E2(0x207)]()?.[E2(0x1350)];
      this[E2(0x83a)] !== kM &&
        ((this[
          "currentTrainingWeight"
        ] = kM),
        this[E2(0x183f)][E2(0x377)]());
    }
    [lI(0x164c)](kM) {
      const E3 = lI;
      bP[E3(0x13f2)](() => {
        const E4 = E3;
        let { player: kN } = this;
        (kM
          ? cb[E4(0x26d)](this["player"], {
              "id": "knocked",
              "permissionCategories":
                [bO[E4(0xe92)], bO[E4(0x600)]],
            })
          : cb[E4(0x14bc)](this[E4(0x193c)], E4(0x6b1)),
          kM
            ? kN[E4(0xe83)][E4(0x249)](
                bT["ThirdPerson"],
              )
            : kN[E4(0xe83)][E4(0xad4)](),
          kN[E4(0x36a)](E4(0x1753), kM));
      });
    }
  };
function gk(kM) {
  const E5 = lI;
  let kN = fx[E5(0x16b8)](kM);
  if (kN instanceof gj) return kN;
  throw new Error(E5(0x14fb));
}
var gm = class {
    [lI(0x182a)](kM) {
      const E6 = lI;
      let { damageSource: kN, hurtEntity: kO } = kM,
        { cause: kQ, damagingEntity: kR } = kN,
        { dimension: kS, location: kT } = kO,
        kV = fy(kO),
        kW = kQ === bI["entityAttack"];
      if (kW && kR) {
        let kY = fy(kR);
        kY &&
          (kY[E6(0x2f4)] &&
            (kM[E6(0x11e1)] = gp[
              "calculateModifiedMeleeDamage"
            ](kY, kM["damage"])),
          kY[E6(0x1119)] &&
            bL["run"](() => {
              const E7 = E6;
              kM[E7(0xfcd)] || kY[E7(0x1739)][E7(0x185a)]([kO]);
            }));
      }
      if (kV) {
        let { combo: kZ, guard: l0, health: l1 } = kV;
        if (kQ === bI[E6(0xa50)]) {
          kM["cancel"] = !0x0;
          return;
        }
        if (kW && kR) {
          if (kV[E6(0xef6)][E6(0x9e4)]) {
            ((kM[E6(0xfcd)] = !0x0),
              bL[E6(0x13f2)](() =>
                l0["tryBreakGuard"](kR),
              ));
            return;
          }
          if (l0[E6(0x10bc)](kR)) {
            ((kM[E6(0xfcd)] = !0x0), bL[E6(0x13f2)](() => l0[E6(0xda3)]()));
            return;
          }
        }
        if (kV instanceof gj) {
          let { dimension: l2, location: l4 } = kO;
          if (
            kV[
              "getCurrentFusion"
            ]()?.["isController"] === !0x1
          ) {
            kM[E6(0xfcd)] = !0x0;
            return;
          }
          if (
            kR instanceof bK &&
            cN(l2)[
              "isSafeZoneLocation"
            ](l4)
          ) {
            kM[E6(0xfcd)] = !0x0;
            return;
          }
        }
        (l1[E6(0xf7e)](kM[E6(0x11e1)], kR),
          kZ[E6(0x1916)](),
          l1[E6(0x105f)]
            ? bL["run"](() => {
                const E8 = E6;
                (kO[E8(0x15cf)](E8(0x1332))?.[E8(0x105f)] ?? 0x0) <= 0x0 ||
                  kO[E8(0x15cf)](E8(0x1332))?.[E8(0x12d4)]();
              })
            : (kM[E6(0x11e1)] = 0x77359400));
      }
      bL[E6(0x13f2)](() => {
        const E9 = E6;
        kM[E9(0x11e1)] !== 0x77359400 &&
          dj[E9(0xfb4)](
            kS,
            kT,
            E9(0x151b) + Math[E9(0x1498)](kM["damage"]),
          );
      });
    }
    [lI(0xfb2)](kM, kN) {
      const Eb = lI;
      let { attributes: kO, combo: kQ, ki: kR, masteries: kS, skills: kT } = kM,
        kV = kO[Eb(0x461)][Eb(0x740)](
          "melee_damage",
        ),
        kW = kT[Eb(0x1891)]();
      for (let kY of kW)
        kY[Eb(0x1710)] &&
          (kY["kiDrainTrigger"] ===
            Eb(0x701) &&
            (kR[Eb(0x105f)] >= kY[Eb(0x1289)]
              ? kR[Eb(0x111c)](kY[Eb(0x1289)])
              : kY[Eb(0xf13)]()),
          kY["masteryOptions"] &&
            kY[Eb(0x15ee)][Eb(0x1258)] === "on_hit" &&
            (kS["getMastery"](kY["id"])?.[
              "addPercentage"
            ](0x1),
            kO[Eb(0x377)]()));
      if (kV instanceof ff) {
        let kZ =
          this[
            "getModifiedSkillDamage"
          ](kM);
        return (kN + kV["value"] + kZ) * kQ[Eb(0x765)];
      }
      return kN;
    }
    [lI(0x260)](kM) {
      const Ec = lI;
      if (aM[Ec(0xa2f)](kM[Ec(0xf95)], bJ["Mainhand"]))
        return 0x0;
      let kN = kM[Ec(0x15e7)]
          [Ec(0x1778)]("weapon")
          [Ec(0xc5e)](({ baseDamage: kR, isEnabled: kS }) => kS && kR > 0x0)
          [Ec(0x142a)]((kR, kS) => kR + kS[Ec(0x7b4)], 0x0),
        { attributes: kO } = kM,
        kQ = kO[Ec(0x4e0)](Ec(0xdb8))?.[Ec(0x12a2)] ?? 0x1;
      return kN * kQ;
    }
  },
  gp = new gm();
import {
  Block as gq,
  EquipmentSlot as gu,
  Player as gv,
  world as gw,
} from "@minecraft/server";
var gx = class lB {
    static [lI(0xee8)](kM) {
      const Ef = lI;
      return !!kM[Ef(0x1573)](Ef(0x69d));
    }
    static [lI(0x174f)]() {
      const Eg = lI;
      let kM = Math[Eg(0x1498)](Math[Eg(0xa6b)]() * 0xf4240);
      return Eg(0x1554) + Date[Eg(0x18d5)]() + "_" + kM;
    }
    static ["generateLore"](kM) {
      const Eh = lI;
      if (kM instanceof gq)
        return [
          {
            "rawtext": [
              { "text": "\u00a7r\u00a77" },
              { "translate": kM[Eh(0x15a0)] },
            ],
          },
        ];
      let kN = kM[Eh(0x142a)]((kO, kQ) => {
        const Ej = Eh;
        let kR = kQ[Ej(0x9f3)] || kQ[Ej(0x15a0)];
        return ((kO[kR] = (kO[kR] || 0x0) + 0x1), kO);
      }, {});
      return Object[Eh(0x1626)](kN)[Eh(0x186b)](([kO, kQ]) => ({
        "rawtext": [
          { "text": Eh(0x2cd) },
          { "translate": kO },
          { "text": " x" + kQ },
        ],
      }));
    }
    static [lI(0x85d)](kM) {
      const Ek = lI;
      let kN = String(kM[Ek(0x1573)](Ek(0x69d)));
      return gw[
        "structureManager"
      ][Ek(0x2f2)](kN);
    }
    static [lI(0x102b)](kM, kN, kO, kQ) {
      const Em = lI;
      let kR = lB[Em(0x85d)](kN);
      kR &&
        (gw[Em(0x757)][Em(0x13b9)](kR, kO, kQ),
        kN[Em(0x6c9)](void 0x0),
        kN[Em(0x2a7)](Em(0x69d)),
        kO[Em(0xf02)](
          "dbe:hoi_poi_capsule_spawn",
          kQ,
        ),
        kO[Em(0x16c)](
          "common.explode",
          kQ,
          { "pitch": 0x2 },
        ),
        aP[
          "tryDamageHeldItem"
        ](kM, 0x1),
        kM[Em(0x15cf)](Em(0x223))?.[Em(0x1907)](gu[Em(0x74a)], kN));
    }
    static [lI(0x14e8)](kM, kN, kO) {
      const Ep = lI;
      if (kO["length"]) {
        let { dimension: kQ, location: kR } = kO[0x0],
          kS = this[Ep(0x174f)](),
          kT = gw[Ep(0x757)][Ep(0x17bf)](kS, kQ, kR, kR, {
            "includeBlocks": !0x1,
          });
        (kN["setLore"](this[Ep(0x1065)](kO)),
          kN[Ep(0x2a7)](Ep(0x69d), kS),
          kT[Ep(0xabb)](),
          kM[Ep(0x15cf)](Ep(0x223))?.[Ep(0x1907)](gu[Ep(0x74a)], kN));
        for (let kV of kO) kV["remove"]();
      }
    }
    static ["tryStoreBlock"](
      kM,
      kN,
      kO,
    ) {
      const Eq = lI;
      let kQ = cN(kM["dimension"])[Eq(0x1084)](
          kM,
          kO[Eq(0x430)],
        ),
        kR = kN[Eq(0x15cf)](
          "dbe:hoi_poi_capsule",
        );
      if (kQ && kR) {
        let { dimension: kS, location: kT } = kO,
          kV = this[Eq(0x174f)](),
          kW = gw[
            "structureManager"
          ]["createFromWorld"](
            kV,
            kS,
            kT,
            kT,
            {
              "includeEntities":
                !0x1,
            },
          );
        (kN["setLore"](this[Eq(0x1065)](kO)),
          kN[Eq(0x2a7)](Eq(0x69d), kV),
          kW[Eq(0xabb)](),
          kO[Eq(0x15cf)](
            "minecraft:inventory",
          )?.[Eq(0x733)]?.[Eq(0x10a3)](),
          kO["setType"](Eq(0x58e)),
          kM[Eq(0x15cf)](Eq(0x223))?.[Eq(0x1907)](
            gu["Mainhand"],
            kN,
          ));
      }
    }
    static [lI(0xfa8)](kM, kN, kO) {
      const Eu = lI;
      let kQ = cN(kM["dimension"])[Eu(0x1084)](
          kM,
          kO,
        ),
        kR = kN[Eu(0x15cf)](
          "dbe:hoi_poi_capsule",
        );
      if (kQ && kR) {
        let kS = kN[Eu(0x15cf)](Eu(0x10b4)),
          { exclude_families: kT } = kR[Eu(0x7c4)][Eu(0x426)];
        if (kS?.[Eu(0x17e5)](kM) || this[Eu(0xee8)](kN)) return;
        let { dimension: kV } = kM,
          kW = k[Eu(0x1498)](kO),
          kY = kV[Eu(0x400)]({
            "excludeTypes": [Eu(0xd5d)],
            "excludeFamilies": kT,
            "location": kW,
            "volume": new l(0x1, 0x1, 0x1),
          });
        (kY["forEach"]((kZ) => kZ[Eu(0x1543)](kO)),
          this[Eu(0x14e8)](kM, kN, kY),
          kS?.[Eu(0x12fc)](kM));
      }
    }
  },
  gy = class {
    constructor() {
      const Ev = lI;
      this[Ev(0x14a3)] = this[Ev(0x14a3)]["bind"](this);
    }
    [lI(0x14a3)]({ block: kM, blockFace: kN, itemStack: kO, source: kQ }) {
      const Ew = lI;
      if (kQ instanceof gv) {
        if (
          !cN(kM[Ew(0x102a)])[Ew(0x1084)](
            kQ,
            kM["location"],
          )
        )
          return;
        let kR = kO["getComponent"](
          Ew(0x10b4),
        );
        if (kR?.[Ew(0x17e5)](kQ)) return;
        if (
          (kR?.[Ew(0x12fc)](kQ), gx["isStoring"](kO))
        ) {
          let kS = k[Ew(0x5bc)](
            kM["location"],
            aS[Ew(0xeea)](kN),
          );
          gx[Ew(0x102b)](
            kQ,
            kO,
            kM["dimension"],
            kS,
          );
        } else
          gx["tryStoreBlock"](
            kQ,
            kO,
            kM,
          );
      }
    }
  };
import { dragonBallsData as gz } from "./data/dragon_balls_data.js";
import {
  system as gA,
  world as gB,
} from "@minecraft/server";
var gC = class {
    constructor(kM, kN, kO) {
      const Ex = lI;
      ((this[
        "dragonBallConfig"
      ] = kM),
        (this[Ex(0x18c9)] = kN),
        (this[Ex(0x166)] = kO));
    }
    get ["cooldown"]() {
      const Ey = lI;
      return this[Ey(0x9cd)]["cooldownMs"];
    }
    get ["detectableByRadar"]() {
      const Ez = lI;
      return this[Ez(0x9cd)][Ez(0x4cf)] ?? !0x0;
    }
    get ["id"]() {
      const EA = lI;
      return this[
        "dragonBallConfig"
      ][EA(0x122a)];
    }
    get [lI(0xf8a)]() {
      const EB = lI;
      return this[EB(0x18c9)]["isPetrified"];
    }
    get [lI(0x159a)]() {
      const EC = lI;
      return this[EC(0x18c9)][EC(0xbb0)]
        ? Date[EC(0x18d5)]() - this[EC(0x18c9)][EC(0xbb0)] >= this[EC(0x11bc)]
        : !0x0;
    }
    get ["isUsed"]() {
      const ED = lI;
      return typeof this[ED(0x18c9)][ED(0xbb0)] == ED(0x807);
    }
    get [lI(0x193b)]() {
      const EE = lI;
      return (
        this[
          "dragonBallConfig"
        ][EE(0x193b)] ?? 0x1
      );
    }
    get [lI(0x18b7)]() {
      const EF = lI;
      return this[EF(0x9cd)][EF(0x18b7)];
    }
    get [lI(0x16d2)]() {
      const EG = lI;
      return this[
        "dragonBallConfig"
      ][EG(0x16d2)];
    }
    get [lI(0x1af)]() {
      const EH = lI;
      return this[EH(0x9cd)][EH(0x1af)];
    }
    get [lI(0x11e3)]() {
      const EI = lI;
      return this[EI(0x9cd)][EI(0x11e3)];
    }
    [lI(0x499)](kM) {
      const EJ = lI;
      return this[EJ(0x18c9)][EJ(0xdd2)][EJ(0xc5e)](
        (kN) => kN[EJ(0x96d)] === kM["id"],
      );
    }
    [lI(0x1480)]() {
      const EK = lI;
      return this[EK(0x18c9)][EK(0xdd2)][EK(0x6e9)];
    }
    [lI(0x8f6)]() {
      const EL = lI;
      return this[EL(0x18c9)];
    }
    [lI(0xe07)]() {
      const EM = lI;
      ((this[EM(0x18c9)]["isPetrified"] =
        !0x0),
        (this[EM(0x18c9)][EM(0xbb0)] = Date[EM(0x18d5)]()),
        this[EM(0x166)]["save"]());
    }
    ["restore"]() {
      const EN = lI;
      ((this[EN(0x18c9)][EN(0xf8a)] = !0x1),
        delete this[EN(0x18c9)][EN(0xbb0)],
        this[EN(0x166)][EN(0x475)]());
    }
    ["spawnInstance"](kM, kN) {
      const EO = lI;
      (this[EO(0x18c9)][EO(0xdd2)][EO(0xfef)]({
        "dimensionId": kM["id"],
        "location": kN,
        "placed": !0x1,
        "typeId": this["id"],
      }),
        this[
          "dragonBallManager"
        ][EO(0x475)]());
    }
    [lI(0x425)]() {
      const EP = lI;
      let { isPetrified: kM, isPetrificationExpired: kN, isUsed: kO } = this,
        kQ = this[EP(0x1480)](),
        kR = !0x1;
      ((kQ === 0x0 || (kM && kN)) &&
        (this["restore"](),
        this["spawnAll"]()),
        !kM && kO && this[EP(0xe07)]());
      for (let kS of this[EP(0x18c9)]["tracked"]) {
        let kT = gB["getDimension"](
            kS[EP(0x96d)],
          ),
          kV = kT[EP(0xd31)](kS[EP(0x430)]);
        kV &&
          (kS[EP(0x15fc)] &&
            kV[EP(0x1350)] !== this["id"] &&
            (kV[EP(0x117b)](EP(0x58e)),
            this[EP(0x18c9)][EP(0xdd2)][EP(0xc95)](
              this[EP(0x18c9)]["tracked"][EP(0x11c6)](kS),
              0x1,
            ),
            (kR = !0x0)),
          kS[EP(0x15fc)] ||
            (kR = this[
              "tryPlaceDragonBall"
            ](kT, kS)));
      }
      kR && this[EP(0x166)][EP(0x475)]();
    }
    [lI(0x108d)](kM) {
      const EQ = lI;
      return (
        gB[EQ(0x41e)](kM[EQ(0x96d)])
          [EQ(0xae6)](kM[EQ(0x430)])
          ?.[EQ(0x1631)]() || kM[EQ(0x430)]
      );
    }
    [lI(0xed9)](kM) {
      const ER = lI;
      let kN = Math["random"]() * (kM * 0x2) - kM,
        kO = Math[ER(0xa6b)]() * (kM * 0x2) - kM,
        kQ = new l(kN, 0x0, kO);
      return k["floor"](kQ);
    }
    ["spawnAll"]() {
      const ES = lI;
      let kM = this[ES(0x1480)]();
      for (let kN of this[
        "dragonBallConfig"
      ]["spawnRules"])
        for (
          let kO = kM;
          kO < this["requiredBalls"];
          kO++
        ) {
          let kQ = this[ES(0xed9)](kN[ES(0x10ef)]),
            kR = gB[ES(0x41e)](
              kN["dimensionId"],
            );
          this[ES(0xa36)](kR, kQ);
        }
    }
    [lI(0x14f2)](kM, kN) {
      const ET = lI;
      let kO =
        this[
          "findValidSpawnLocation"
        ](kN);
      ((kN["location"] = kO),
        (kN["placed"] = !0x0));
      try {
        return (kM?.[ET(0xd34)](kO, this["id"]), !0x0);
      } catch {
        return !0x1;
      }
    }
  },
  gD = class {
    [lI(0x1281)];
    [lI(0x12dc)] = new Map();
    [lI(0x18c9)] = [];
    constructor() {
      gA["run"](() => {
        const EU = d;
        this[EU(0x1281)] = bB(gB, EU(0x14fe));
        let kM = this[EU(0x1281)]["get"](
          "dragon_balls",
        );
        (Array[EU(0x24f)](kM) && (this[EU(0x18c9)] = kM),
          this[
            "loadDragonBalls"
          ]());
      });
    }
    [lI(0x1637)](kM) {
      const EV = lI;
      return this[EV(0x12dc)]["get"](kM);
    }
    ["getDragonBallBySourceTypeId"](
      kM,
    ) {
      const EW = lI;
      return this[EW(0x1014)]()[EW(0x485)](({ sourceId: kN }) => kN === kM);
    }
    [lI(0x1014)]() {
      const EX = lI;
      return [...this[EX(0x12dc)][EX(0x4f0)]()];
    }
    [lI(0x5d1)](kM, kN) {
      const EY = lI;
      let kO =
          this["getDragonBalls"](),
        kQ = [];
      for (let kR of kO)
        !kR[EY(0x4cf)] || kR[EY(0xf8a)] || kQ[EY(0xfef)](...kR[EY(0x499)](kM));
      return kQ[EY(0x1338)]((kS, kT) => {
        const EZ = EY;
        let kV = k[EZ(0x35a)](kN, kS[EZ(0x430)]),
          kW = k[EZ(0x35a)](kN, kT[EZ(0x430)]);
        return kV - kW;
      });
    }
    ["save"]() {
      const F0 = lI;
      ((this["state"] = this[
        "getDragonBalls"
      ]()["map"]((kM) => kM["getState"]())),
        this[F0(0x1281)]?.["set"](F0(0x58d), this[F0(0x18c9)]));
    }
    [lI(0x13a8)]() {
      const F1 = lI;
      for (let kM of gz) {
        let kN = this[F1(0x18c9)][F1(0x485)](
            ({ typeId: kQ }) => kQ === kM[F1(0x122a)],
          ) ?? {
            "isPetrified": !0x1,
            "tracked": [],
            "typeId": kM[F1(0x122a)],
          },
          kO = new gC(kM, kN, this);
        this["dragonBallMap"][F1(0xa01)](
          kM["blockId"],
          kO,
        );
      }
    }
  },
  gE = new gD();
import {
  ItemStack as gF,
  system as gG,
} from "@minecraft/server";
var gH = class extends cQ {
  [lI(0x2ec)];
  [lI(0x15a0)];
  constructor(kM, kN, kO) {
    const F2 = lI;
    (super(kM, kN, kO), (this["taskData"] = kN));
    try {
      this["localizationKey"] =
        new gF(kN[F2(0x720)])[F2(0x15a0)];
    } catch {
      this["localizationKey"] =
        kN[F2(0x720)];
    }
  }
  get [lI(0x186e)]() {
    return !0x1;
  }
  get [lI(0x4f6)]() {
    const F3 = lI;
    return this[F3(0x2ec)][F3(0x4f6)];
  }
  get [lI(0xbef)]() {
    const F4 = lI;
    return this[F4(0x2ec)][F4(0x720)];
  }
  get ["removeItemsOnComplete"]() {
    const F5 = lI;
    return (
      this[F5(0x2ec)][
        "removeItemsOnComplete"
      ] ?? !0x0
    );
  }
  get [lI(0x1726)]() {
    const F6 = lI;
    return this[F6(0x2ec)]["count"] ?? 0x1;
  }
  [lI(0x561)]() {
    const F7 = lI;
    let { deliverToNpc: kM } = this;
    return {
      "rawtext": [
        {
          "translate": kM
            ? F7(0x439)
            : "quest.objective.collect_item",
          "with": {
            "rawtext": [
              { "translate": this[F7(0x15a0)] },
              kM
                ? {
                    "translate":
                      F7(0x290) +
                      kM["replace"](F7(0x17b3), "") +
                      F7(0xe4f),
                  }
                : {},
            ],
          },
        },
      ],
    };
  }
  ["onComplete"]() {
    const F8 = lI;
    this[
      "removeItemsOnComplete"
    ] &&
      gG[F8(0x13f2)](() => {
        const F9 = F8;
        let { player: kM } =
          this[F9(0x33c)][F9(0x356)]["dbePlayer"];
        kM[F9(0x1261)](
          F9(0x13a1) + this[F9(0xbef)] + F9(0xa6f) + this[F9(0x1726)],
        );
      });
  }
  [lI(0x10ed)]() {
    const Fb = lI;
    if (!this["isCompleted"]) {
      let kM = this[Fb(0x438)]();
      this["setProgress"](kM);
    }
  }
  [lI(0x438)]() {
    const Fc = lI;
    let { player: kM } =
        this[Fc(0x33c)][Fc(0x356)]["dbePlayer"],
      kN = kM[Fc(0x15cf)](Fc(0x1b9)),
      kO = 0x0;
    if (kN) {
      let { container: kQ } = kN;
      aP[Fc(0x1717)](kQ, (kR, kS) => {
        const Ff = Fc;
        kS["typeId"] === this[Ff(0xbef)] &&
          (kO += kS[Ff(0x17f9)]);
      });
    }
    return kO;
  }
};
import {
  Player as gI,
  system as gJ,
} from "@minecraft/server";
function d(b, c) {
  b = b - 0x162;
  const e = a();
  let f = e[b];
  return f;
}
import { system as gK } from "@minecraft/server";
var gL = class lC {
  constructor(kM) {
    const Fg = lI;
    ((this[Fg(0xf95)] = kM),
      ((this[Fg(0x97b)] = { "steering": 0x0 }),
      gK[Fg(0x230)](() => {
        const Fh = Fg;
        kM[Fh(0x651)] && this[Fh(0x414)]();
      })));
  }
  static [lI(0xfc8)] = new WeakMap();
  [lI(0x97b)];
  [lI(0x1e8)];
  [lI(0x363)] = 0x0;
  ["rollDiff"] = 0x0;
  [lI(0x1654)] = {
    "frontLeft": 0x0,
    "frontRight": 0x0,
    "backLeft": 0x0,
    "backRight": 0x0,
    "center": 0x0,
  };
  get [lI(0x72e)]() {
    return 0x28;
  }
  static [lI(0x16b8)](kM) {
    const Fj = lI;
    if (!this[Fj(0xfc8)]["has"](kM)) {
      let kN = new lC(kM);
      lC["instances"][Fj(0xa01)](kM, kN);
    }
    return lC["instances"][Fj(0x2f2)](kM);
  }
  get ["isDrifting"]() {
    const Fk = lI;
    return (
      this[Fk(0x38b)][Fk(0x1089)]["y"] < 0x0 &&
      this[Fk(0x38b)][Fk(0x8e6)] > 0.2
    );
  }
  get ["movement"]() {
    const Fm = lI;
    return (
      this["_movement"] ||
        (this[Fm(0x1e8)] = new gP(this)),
      this[Fm(0x1e8)]
    );
  }
  [lI(0x11ab)]() {
    const Fp = lI;
    let kM = this[Fp(0xf95)][Fp(0x15cf)](Fp(0x14bb));
    return kM ? kM["getRiders"]() : [];
  }
  ["setSteering"](kM) {
    const Fq = lI;
    ((this[Fq(0x97b)][Fq(0x139e)] = i(kM, -0x1, 0x1)),
      this["entity"][Fq(0x36a)](
        Fq(0x709),
        this[Fq(0x97b)][Fq(0x139e)] * this[Fq(0x72e)],
      ));
  }
  [lI(0x799)]() {
    const Fu = lI;
    return this[Fu(0x97b)][Fu(0x139e)];
  }
  async [lI(0x414)]() {
    const Fv = lI;
    let { location: kM } = this[Fv(0xf95)],
      kN = this[Fv(0xf95)]["getRotation"](),
      kO = {},
      kQ = {
        "frontLeft": {
          "x": -0.75,
          "y": 0x2,
          "z": 0.5,
        },
        "frontRight": {
          "x": 0.75,
          "y": 0x2,
          "z": 0.5,
        },
        "backLeft": {
          "x": -0.75,
          "y": 0x2,
          "z": -0.5,
        },
        "backRight": {
          "x": 0.75,
          "y": 0x2,
          "z": -0.5,
        },
        "center": { "x": 0x0, "y": 0x2, "z": 0x0 },
      };
    for (let [kY, kZ] of Object["entries"](kQ)) {
      let l0 = k["rotateY"](
          kZ,
          -(kN["y"] * (Math["PI"] / 0xb4)),
        ),
        l1 = k[Fv(0x5bc)](kM, l0),
        l2 = this[Fv(0xf95)][Fv(0x102a)][Fv(0x1490)](
          "dbe:location",
          l1,
        );
      (l2[Fv(0xf9b)]({ "x": 0x0, "y": -0x64, "z": 0x0 }),
        (kO[kY] = l2));
    }
    await gK[Fv(0xc8e)](0x1);
    let kR =
        kO[Fv(0x16c3)][Fv(0x430)]["y"] - this[Fv(0xf95)][Fv(0x430)]["y"],
      kS =
        kO[Fv(0x102c)][Fv(0x430)]["y"] - this[Fv(0xf95)][Fv(0x430)]["y"],
      kT =
        kO["backLeft"][
          "location"
        ]["y"] - this[Fv(0xf95)][Fv(0x430)]["y"],
      kV =
        kO[Fv(0xb4e)]["location"]["y"] -
        this[Fv(0xf95)]["location"]["y"],
      kW =
        kO[Fv(0x638)][Fv(0x430)]["y"] - this[Fv(0xf95)][Fv(0x430)]["y"];
    ((this[Fv(0x1654)][Fv(0x16c3)] = i(kR, -0x1, 0x1)),
      (this[Fv(0x1654)][Fv(0x102c)] = i(kS, -0x1, 0x1)),
      (this[Fv(0x1654)][Fv(0x35d)] = i(kT, -0x1, 0x1)),
      (this[Fv(0x1654)][Fv(0xb4e)] = i(kV, -0x1, 0x1)),
      (this["sensors"][Fv(0x638)] = i(kW, -0x1, 0x1)),
      (this[Fv(0x363)] = (kR + kS) / 0x2 - (kT + kV) / 0x2),
      (this["rollDiff"] =
        (kS + kV) / 0x2 - (kR + kT) / 0x2));
    for (let l4 of Object[Fv(0x4f0)](kO)) l4[Fv(0x1596)]();
  }
};
function gM(kM) {
  const Fw = lI;
  return gL[Fw(0x16b8)](kM);
}
var gN = 0.5;
function gO(kM) {
  const Fx = lI;
  let kN = kM[Fx(0x15cf)](Fx(0x5e4));
  if (kN) {
    let { entityRidingOn: kO } = kN;
    if (kO[Fx(0x1350)] === Fx(0xbf0)) {
      let kQ = gM(kO);
      if (kQ) {
        let kR = kM["inputInfo"][Fx(0x16e4)]();
        kQ[Fx(0x38b)][Fx(0xc0f)](kR);
      }
    }
  }
}
var gP = class {
  constructor(kM) {
    const Fy = lI;
    ((this[Fy(0x339)] = kM),
      gJ[Fy(0x230)](() => {
        const Fz = Fy;
        (this[Fz(0x15fe)](), this[Fz(0x12e6)]());
        for (let kN of this[Fz(0x339)][Fz(0x11ab)]())
          kN instanceof gI &&
            kN[Fz(0x1301)]["setActionBar"](
              Fz(0x51c) +
                kM["sensors"][Fz(0x638)][Fz(0x76e)](0x2) +
                Fz(0xb2b) +
                this[Fz(0x8e6)][Fz(0x76e)](0x2) +
                Fz(0x263) +
                kM["pitchDiff"][Fz(0x76e)](0x2) +
                Fz(0x229) +
                kM["rollDiff"][
                  "toFixed"
                ](0x2),
            );
      }));
  }
  ["direction"] = { "x": 0x0, "y": 0x0 };
  [lI(0x8e6)] = 0x0;
  get [lI(0x155f)]() {
    const FA = lI;
    return this[FA(0x1089)]["x"] !== 0x0;
  }
  [lI(0x107b)](kM) {
    const FB = lI;
    this[FB(0x7bb)](this[FB(0x8e6)] + kM);
  }
  [lI(0xc0f)](kM) {
    const FC = lI;
    this[FC(0x1089)] = kM;
  }
  [lI(0x7bb)](kM) {
    const FD = lI;
    ((this[FD(0x8e6)] = i(kM, -0.1, gN)),
      this[FD(0x339)][FD(0xf95)][FD(0x36a)](FD(0xe30), kM));
  }
  ["applyFriction"](kM, kN) {
    const FE = lI;
    return kM > 0x0
      ? Math[FE(0xdb2)](0x0, kM - kN)
      : kM < 0x0
        ? Math[FE(0x1f5)](0x0, kM + kN)
        : 0x0;
  }
  [lI(0x25a)]() {
    const FF = lI;
    let { entity: kM, pitchDiff: kN, rollDiff: kO } = this[FF(0x339)],
      kQ = kM[FF(0xfe5)](),
      kR = 0.05,
      kS = i(Math["abs"](kN) > kR ? kN : 0x0, -0x1, 0x1),
      kT = Math[FF(0x133e)](kO) > kR ? kO : 0x0,
      kV =
        this[FF(0x339)][FF(0x799)]() *
        this[FF(0x339)][
          "maxSteeringAngle"
        ] *
        this["speed"];
    ((kQ["y"] += kV),
      (kQ["x"] = kS * 0x2d),
      this["vehicle"]["entity"][
        FF(0x156a)
      ](kQ));
  }
  [lI(0x12e6)]() {
    const FG = lI;
    let { entity: kM, sensors: kN } = this[FG(0x339)],
      kO = (kN[FG(0x16c3)] + kN[FG(0x102c)]) / 0x2,
      kQ = kM[FG(0x5c1)](),
      kR = kM[FG(0xb23)](),
      kS = this[FG(0x339)]["isDrifting"]
        ? 0x1
        : 0x0,
      kT = k["lerp"](kQ, kR, kS);
    (this["vehicle"]["entity"][
      FG(0xf9b)
    ]({
      "x": kT["x"] * this["speed"],
      "y": 0x0,
      "z": kT["z"] * this[FG(0x8e6)],
    }),
      this[FG(0x7bb)](this[FG(0x8e6)]),
      this[
        "updateMotorSound"
      ]());
  }
  [lI(0x15fe)]() {
    const FH = lI;
    let kM =
        this["vehicle"][
          "getSteering"
        ](),
      kN = this["direction"]["x"];
    if (kN !== 0x0) {
      let kO = Math[FH(0x5bf)](kM),
        kQ = Math[FH(0x5bf)](kN);
      kO !== 0x0 && kO !== kQ
        ? this[FH(0x339)]["setSteering"](
            kM - kN * 0.025,
          )
        : this[FH(0x339)]["setSteering"](
            kM - kN * 0.05,
          );
    }
    if (
      (this[FH(0x1089)]["y"] > 0x0 &&
        this[FH(0x339)][FH(0x38b)]["addSpeed"](0.0025),
      this[FH(0x1089)]["y"] !== 0x0 && !kN)
    ) {
      let kR = this[FH(0xdbf)](kM, 0.05);
      this[FH(0x339)][FH(0x508)](kR);
    }
    if (this["direction"]["y"] === 0x0) {
      let kS = this[FH(0xdbf)](this[FH(0x8e6)], 0.005);
      this[FH(0x7bb)](kS);
    }
    (this["direction"]["y"] < 0x0 &&
      this[FH(0x339)][FH(0x38b)][FH(0x107b)](
        this[FH(0x8e6)] > 0x0 ? -0.005 : -0.0025,
      ),
      this[FH(0x25a)]());
  }
  [lI(0x1775)]() {
    const FI = lI;
    let { entity: kM } = this["vehicle"],
      kN = this[FI(0x8e6)] / gN,
      kO;
    kN > 0.9
      ? (kO =
          "vehicle.motor_idle3")
      : kN > 0.7
        ? (kO =
            "vehicle.motor_idle2")
        : (kO =
            "vehicle.motor_idle1");
    let kQ = 0x1,
      kR = 0.5 + kN * 0.5;
    (this["vehicle"][FI(0x3c1)] &&
      kM[FI(0x102a)][FI(0x16c)](FI(0x62e), kM[FI(0x430)], {
        "pitch": kQ,
        "volume": kR,
      }),
      kM[FI(0x102a)][FI(0x16c)](kO, kM[FI(0x430)], {
        "pitch": kQ,
        "volume": kR,
      }));
  }
};
import {
  EntityDamageCause as gQ,
  system as gR,
} from "@minecraft/server";
var gS = class {
    [lI(0x1469)](kM, kN, kO, kQ) {
      const FJ = lI;
      let {
        canCutTail: kR,
        damage: kS,
        entity: kT,
        explosionPower: kV,
        owner: kW,
      } = kM;
      if (!kV && kQ?.["isValid"]) {
        if (kR && Math["random"]() < 0.1) {
          let kY = fy(kQ);
          kY &&
            kY[FJ(0x12ae)]?.["id"] === "saiyan" &&
            !kY[FJ(0x22a)] &&
            kY[FJ(0xa4c)]();
        }
        if (
          !!kQ["applyDamage"](kS, {
            "cause": gQ[FJ(0x169)],
            "damagingEntity": kW,
          })
        ) {
          let kZ = kT["getVelocity"](),
            l0 = k[FJ(0xffd)](kZ, 0x5);
          kQ["applyKnockback"](
            { "x": l0["x"], "z": l0["z"] },
            0x0,
          );
        }
      }
      gR["run"](() => {
        const FK = FJ;
        kT["isValid"] &&
          (kV &&
            dk[FK(0x4c4)](kN, kO, kV, {
              "breaksBlocks": kM[FK(0xedf)],
              "damage": kS,
              "damagingEntity": kW,
              "ignoredEntities": kW
                ? [kW]
                : [],
            }),
          dW[
            "getNearbyKiAttacks"
          ](
            kT[FK(0x102a)],
            kT["location"],
            kM["baseScale"] * 0x2,
          )[FK(0xcde)]((l1) => {
            const FL = FK;
            let { dimension: l2, location: l4 } = l1[FL(0xf95)];
            gT[FL(0x1469)](l1, l2, l4);
          }),
          kT[FK(0x1596)]());
      });
    }
  },
  gT = new gS();
import { wish_data as gU } from "./data/wish_data.js";
import {
  EasingType as gV,
  system as gW,
  TimeOfDay as gX,
  world as gY,
} from "@minecraft/server";
import { ActionFormData as gZ } from "@minecraft/server-ui";
var h0 = class {
    constructor(kM) {
      const FM = lI;
      this[FM(0x300)] = kM;
    }
    get [lI(0x17f9)]() {
      const FN = lI;
      return this[FN(0x300)][FN(0x17f9)] || 0x1;
    }
    get [lI(0x13f8)]() {
      const FO = lI;
      return this[FO(0x300)]["availableIn"];
    }
    get [lI(0x6c0)]() {
      const FP = lI;
      return this[FP(0x300)][FP(0x6c0)];
    }
    get [lI(0xa4b)]() {
      const FQ = lI;
      return this[FQ(0x300)][FQ(0xa4b)] ?? {};
    }
    get [lI(0x180e)]() {
      const FR = lI;
      return this[FR(0x300)][FR(0x180e)];
    }
    [lI(0x785)]() {
      const FS = lI;
      return {
        "translate": FS(0x310) + this[FS(0x6c0)],
      };
    }
    [lI(0x13f4)](kM, kN) {}
  },
  h1 = class {
    static [lI(0x1846)] = new Map();
    static [lI(0x2f2)](kM) {
      const FT = lI;
      return this[FT(0x1846)][FT(0x2f2)](kM);
    }
    static [lI(0x8e8)](kM, kN) {
      const FU = lI;
      this["wishesMap"][FU(0xa01)](kM, kN);
    }
  },
  h2 = class extends h0 {
    [lI(0x785)]() {
      const FV = lI;
      return {
        "translate":
          "wish.change_race",
        "with": {
          "rawtext": [
            { "translate": this[FV(0x6c0)] },
          ],
        },
      };
    }
    [lI(0x13f4)](kM) {
      const FW = lI;
      gk(kM)["setRace"](this[FW(0x6c0)]);
    }
  };
import { ItemStack as h3 } from "@minecraft/server";
var h4 = class extends h0 {
    ["getTranslationKey"]() {
      const FX = lI;
      return {
        "translate": new h3(this[FX(0x6c0)])[
          FX(0x15a0)
        ],
      };
    }
    [lI(0x13f4)](kM, kN) {
      const FY = lI;
      let kO = new h3(this[FY(0x6c0)]),
        { maxAmount: kQ } = kO;
      for (let kR = this["amount"]; kR > 0x0; kR -= kQ)
        ((kO[FY(0x17f9)] = Math[FY(0x1f5)](kQ, kR)),
          kO[FY(0x6c9)]([
            {
              "rawtext": [
                { "text": FY(0x2cd) },
                { "translate": kN[FY(0x15a0)] },
              ],
            },
          ]),
          kM[FY(0x102a)][FY(0xb14)](kO, kM[FY(0x430)]));
    }
  },
  h5 = class extends h0 {
    [lI(0x785)]() {
      const FZ = lI;
      return {
        "translate":
          "skill." + this[FZ(0x6c0)],
      };
    }
    [lI(0x13f4)](kM) {
      const G0 = lI;
      try {
        gk(kM)[G0(0x15e7)][G0(0x6ff)](this["name"]);
      } catch {}
    }
  },
  h6 = class extends h0 {
    ["grantWish"](kM) {
      const G1 = lI;
      kM[G1(0x106c)]("dbe_" + this["name"]);
    }
  },
  h7 = class extends h0 {
    [lI(0x13f4)](kM) {
      const G2 = lI;
      gk(kM)[G2(0xad7)]();
    }
  },
  h8 = class {
    [lI(0x1846)] = new Map();
    constructor() {
      const G3 = lI;
      (h1["register"](G3(0x18ef), h2),
        h1[G3(0x8e8)](G3(0x720), h4),
        h1[G3(0x8e8)](G3(0x17d3), h5),
        h1[G3(0x8e8)](G3(0x902), h6),
        h1[G3(0x8e8)]("tail", h7));
      for (let kM of gU) {
        let kN = h1[G3(0x2f2)](kM["type"]);
        kN && this[G3(0x1846)]["set"](kM[G3(0x6c0)], new kN(kM));
      }
    }
    ["getAllWishes"]() {
      const G4 = lI;
      return [...this[G4(0x1846)][G4(0x4f0)]()];
    }
    [lI(0x451)](kM, kN) {
      const G5 = lI;
      return this[G5(0x405)]()[G5(0xc5e)](
        (kO) =>
          !(
            !kO[G5(0x13f8)][G5(0x608)](kN) ||
            !cv[G5(0x4c7)](kO[G5(0xa4b)], kM) ||
            (kO instanceof h5 &&
              !kM["skills"][G5(0x10e0)](kO[G5(0x6c0)]))
          ),
      );
    }
    async [lI(0x553)](kM, kN) {
      const G6 = lI;
      let kO = gE[G6(0x980)](kN[G6(0x1350)]);
      if (kO) {
        for (
          ;
          !(this[G6(0x115b)](kN) >= kO["maxWishes"]);
        )
          (await this[G6(0x9d8)](kM, kN),
            kM[G6(0xe83)]["fade"]({
              "fadeColor": {
                "red": 0x1,
                "green": 0x1,
                "blue": 0x1,
              },
              "fadeTime": {
                "fadeInTime": 0x1,
                "fadeOutTime": 0x1,
                "holdTime": 0.1,
              },
            }));
        this["finalizeWishes"](
          kM,
          kN,
        );
      }
    }
    [lI(0x10f3)](kM, kN, kO) {
      const G7 = lI;
      let kQ = kN[G7(0x1490)](kM[G7(0x1af)], kO),
        kR = 0x20,
        { doDayLightCycle: kS } = gY[G7(0x1364)];
      if (kS) {
        let kT = gW[G7(0x230)](() => {
          const G8 = G7;
          let kV = gY[G8(0x1641)]();
          if (kV < gX[G8(0x1595)]) {
            if (
              (gY[G8(0x140e)](Math[G8(0x1f5)](0x3a980, kV + 0x64)),
              gW[G8(0x1493)] % 0x28 === 0x0)
            ) {
              let kW = new l(
                (Math["random"]() - 0.5) * kR + kO["x"],
                kO["y"],
                (Math[G8(0xa6b)]() - 0.5) * kR + kO["z"],
              );
              try {
                kN[G8(0x1490)](
                  "minecraft:lightning_bolt",
                  kW,
                );
              } catch {}
            }
          } else gW[G8(0x468)](kT);
        });
      }
      kN[G7(0x16c)](G7(0xd9b), kO);
      for (let kV of kN[G7(0xcfb)]({
        "location": kO,
        "maxDistance": 0x80,
      }))
        this[G7(0x1733)](kV, kQ, kM);
    }
    [lI(0x945)](kM, kN) {
      const G9 = lI;
      let { dimension: kO, location: kQ } = kN;
      (kM[G9(0xd77)]({
        "translate":
          "message.shenron.wishGranted",
      }),
        kO[G9(0x16c)](G9(0x25f), kQ),
        kN["remove"]());
    }
    [lI(0x115b)](kM) {
      const Gb = lI;
      return (
        fy(kM)?.[Gb(0x6b3)][Gb(0x2f2)](
          "wishes_made",
        ) ?? 0x0
      );
    }
    async [lI(0x1733)](kM, kN, kO) {
      const Gc = lI;
      let kQ =
        kN[Gc(0x15cf)](
          "minecraft:scale",
        )?.[Gc(0x168a)] ?? 0x1;
      (kM[Gc(0xe83)][Gc(0x249)](Gc(0x1ac), {
        "facingLocation": k[
          Gc(0x5bc)
        ](kN["location"], { "y": 0x20 * kQ }),
        "location": k[Gc(0x5bc)](
          kN["location"],
          { "x": 0x20 * kQ, "y": 0x20 * kQ, "z": 0x20 * kQ },
        ),
        "easeOptions": {
          "easeTime": 0.5,
          "easeType": gV["InCirc"],
        },
      }),
        kO["spawnSound"] &&
          (kM[Gc(0x12c1)](kO["spawnSound"], {
            "fade": 0x1,
          }),
          aM[Gc(0xaba)](kM, 0.5, 0x5)),
        await gW[Gc(0xc8e)](0x28),
        kO[Gc(0x16d2)] && kN[Gc(0x1733)](kO[Gc(0x16d2)]),
        await gW[Gc(0xc8e)](0xc8),
        kM[Gc(0xe83)][Gc(0x1539)]({
          "fadeColor": {
            "red": 0x1,
            "green": 0x1,
            "blue": 0x1,
          },
          "fadeTime": {
            "fadeInTime": 0.5,
            "fadeOutTime": 0.5,
            "holdTime": 0.5,
          },
        }),
        await gW[Gc(0xc8e)](0xf),
        kM[Gc(0xe83)][Gc(0xad4)]());
    }
    async [lI(0x9d8)](kM, kN) {
      return new Promise((kO) => {
        const Gf = d;
        let kQ = gk(kM),
          kR = this[Gf(0x451)](kQ, kN[Gf(0x1350)]),
          kS = new gZ();
        (kS[Gf(0x415)](Gf(0x1254)), kS[Gf(0x170b)](""));
        for (let kT of kR) kS[Gf(0x3df)](kT[Gf(0x785)]());
        gW[Gf(0x13f2)](() => {
          const Gg = Gf;
          kS[Gg(0xda4)](kM)["then"]((kV) => {
            const Gh = Gg;
            if (kV[Gh(0x331)]) return;
            let kW = kV["selection"];
            if (typeof kW == Gh(0x807) && kN[Gh(0x651)]) {
              let kY = fy(kN),
                kZ =
                  (kY?.[Gh(0x6b3)][Gh(0x2f2)](
                    "wishes_made",
                  ) ?? 0x0) + 0x1;
              (kR[kW][Gh(0x13f4)](kM, kN),
                kY?.[Gh(0x6b3)]["set"](Gh(0x2ca), kZ),
                kO());
            }
          });
        });
      });
    }
  },
  h9 = new h8(),
  hb = class {
    [lI(0x11c7)](kM) {
      const Gj = lI;
      let kN = gE[
          "getRadarDetectableBalls"
        ](kM[Gj(0x102a)], kM[Gj(0x430)])[0x0],
        kO = 0x0,
        kQ = 0x0;
      if (kN) {
        let kR = kM[Gj(0x5c1)](),
          kS = this[Gj(0x3b8)](kN[Gj(0x430)], kM[Gj(0x430)], kR);
        ((kO = -i(kS["x"], -0x40, 0x40)),
          (kQ = i(kS["z"], -0x40, 0x40)),
          aP[Gj(0x160c)](kM, 0x1));
      }
      kM[Gj(0x36a)](Gj(0x7a9), +("" + (kO + 0xa4) + (kQ + 0xa4)));
    }
    [lI(0x3b8)](kM, kN, kO) {
      const Gk = lI;
      let { x: kQ, z: kR } = kM,
        kS = new l(kQ - kN["x"], 0x0, kR - kN["z"]);
      return {
        "x": Math[Gk(0xf18)](
          -kS["x"] * kO["z"] + kS["z"] * kO["x"],
        ),
        "z": Math["round"](
          -kS["z"] * kO["z"] - kS["x"] * kO["x"],
        ),
      };
    }
  },
  hc = new hb();
import { CONFIG as hf } from "./config/config.js";
var hg = class {
    [lI(0x5ee)](kM, kN) {
      const Gm = lI;
      switch (kN[Gm(0x1350)]) {
        case Gm(0x17bc):
          this[Gm(0x18f0)](kM);
          break;
        case Gm(0x1091):
          this[Gm(0x182b)](kM);
          break;
        case Gm(0x11a6):
          this[
            "applySenzuBeanEffect"
          ](kM);
          break;
        default:
          this[Gm(0x1279)](kM, kN);
          break;
      }
    }
    ["applyDefaultFoodEffect"](
      kM,
      kN,
    ) {
      const Gp = lI;
      let { attributes: kO, health: kQ, ki: kR } = kM,
        kS = kO["stats"][Gp(0x740)](Gp(0x170b)),
        kT = kO[Gp(0x461)][Gp(0x740)](Gp(0x93a));
      if (kS && kT) {
        let kV = kN[Gp(0x15cf)](Gp(0x1791))?.[Gp(0x38e)] || 0.6,
          kW =
            kM[Gp(0x183f)]["stats"][Gp(0x740)](Gp(0x467))?.[
              Gp(0x168a)
            ] ?? 0x1,
          kY = (kV * kW) / 0x3;
        (kQ[Gp(0x8f5)](kS[Gp(0x168a)] * kY),
          kR["addCurrent"](kT[Gp(0x168a)] * kY));
      }
    }
    [lI(0x18f0)](kM) {
      const Gq = lI;
      let { health: kN } = kM;
      kN[Gq(0x8f5)](kN[Gq(0x1e3)] * 0.4);
    }
    ["applyPowerFruitEffect"](
      kM,
    ) {
      const Gu = lI;
      (kM[Gu(0xee5)](),
        kM[Gu(0x193c)][Gu(0xc6e)](Gu(0x15aa), 0x1, {
          "amplifier": 0xff,
        }),
        kM["player"][Gu(0x102a)][Gu(0x16c)](
          "item.senzu_bean.use",
          kM["player"]["location"],
        ),
        kM[Gu(0xcca)][Gu(0x8f5)](
          hf[
            "POWER_FRUIT_TRAINING_POINTS"
          ],
        ),
        aP[Gu(0x12cf)](kM["player"]));
    }
    ["applySenzuBeanEffect"](
      kM,
    ) {
      const Gv = lI;
      (kM[Gv(0xee5)](),
        kM[Gv(0x193c)][Gv(0xc6e)](Gv(0x15aa), 0x1, {
          "amplifier": 0xff,
        }),
        kM[Gv(0x193c)][Gv(0x102a)][Gv(0x16c)](
          Gv(0x295),
          kM[Gv(0x193c)][Gv(0x430)],
        ),
        aP[Gv(0x12cf)](kM[Gv(0x193c)]));
    }
  },
  hh = new hg();
import { skills_data as hj } from "./data/skills_data.js";
import {
  ItemStack as hk,
  system as hm,
} from "@minecraft/server";
import { ActionFormData as hp } from "@minecraft/server-ui";
import { ItemStack as hq } from "@minecraft/server";
function hu(kM) {
  return function () {
    const Gw = d;
    let kN = (kM += 0x6d2b79f5);
    return (
      (kN = Math[Gw(0x13c7)](kN ^ (kN >>> 0xf), kN | 0x1)),
      (kN ^= kN + Math[Gw(0x13c7)](kN ^ (kN >>> 0x7), kN | 0x3d)),
      ((kN ^ (kN >>> 0xe)) >>> 0x0) / 0x100000000
    );
  };
}
var hv = class {
    constructor(kM) {
      const Gx = lI;
      this[Gx(0x16e1)] = kM;
    }
    get [lI(0x1188)]() {
      return (
        this["itemData"][
          "iconPath"
        ] ??
        "textures/items/apple"
      );
    }
    get [lI(0x242)]() {
      const Gy = lI;
      return this[Gy(0x16e1)][Gy(0x242)] ?? [];
    }
    get ["localizationKey"]() {
      const Gz = lI;
      return Gz(0xbca) + this[Gz(0x16e1)]["id"];
    }
    get [lI(0x18f5)]() {
      const GA = lI;
      return this[GA(0x16e1)]["price"];
    }
    [lI(0x1906)](kM) {
      const GB = lI;
      for (let kN of this["items"]) {
        let kO = new hq(kN[GB(0x720)], kN[GB(0x17f9)]);
        kM[GB(0x15cf)](GB(0x375))?.[GB(0x733)][GB(0x18be)](kO);
      }
    }
  },
  hw = class {
    constructor(kM) {
      const GC = lI;
      this[GC(0x1559)] = kM;
      for (let kN of kM["catalog"]) {
        let kO = new hv(kN);
        this["catalog"][GC(0x5bc)](kO);
      }
    }
    ["catalog"] = new Set();
    get ["id"]() {
      const GD = lI;
      return this[GD(0x1559)]["id"];
    }
    [lI(0x13f6)]() {
      const GE = lI;
      return [...this[GE(0xf5a)][GE(0x4f0)]()];
    }
    [lI(0x18ca)](kM) {
      const GF = lI;
      let kN = this[GF(0x13f6)]();
      return this[GF(0x186f)](
        kN,
        this[GF(0x1559)][GF(0x332)]?.[GF(0xc25)] ??
          kN["length"],
        kM,
      );
    }
    [lI(0x8ef)](kM, kN) {
      const GG = lI;
      let { player: kO, zeni: kQ } = kM;
      return kQ["value"] >= kN["price"]
        ? (kO[GG(0x15cf)](GG(0x375))?.["container"][
            GG(0xd29)
          ] ?? 0x0) < kN[GG(0x242)][GG(0x6e9)]
          ? (kO["sendMessage"]({
              "translate": GG(0x1519),
            }),
            !0x1)
          : (kQ["removeValue"](kN[GG(0x18f5)]),
            kN[GG(0x1906)](kM[GG(0x193c)]),
            kO[GG(0x16c)](GG(0x624), { "pitch": 0x4 }),
            !0x0)
        : (kO[GG(0xd77)]({
            "translate": GG(0x15f1),
          }),
          !0x1);
    }
    [lI(0x186f)](kM, kN, kO) {
      const GH = lI;
      let kQ = hu(kO);
      return [...kM][GH(0x1338)](() => kQ() - 0.5)[GH(0xf71)](0x0, kN);
    }
  },
  hx = class {
    ["instances"] = new Map();
    ["getShop"](kM) {
      const GI = lI;
      return this[GI(0xfc8)][GI(0x2f2)](kM);
    }
    [lI(0x8e8)](kM) {
      const GJ = lI;
      let kN = new hw(kM);
      this[GJ(0xfc8)]["set"](kM["id"], kN);
    }
  },
  hy = new hx(),
  hz = class {
    [lI(0x12ca)] = new Map();
    [lI(0x1e5)]() {
      const GK = lI;
      return [
        ...this["dialoguesMap"][
          GK(0x4f0)
        ](),
      ];
    }
    [lI(0xc8c)]() {
      const GL = lI;
      return this[
        "getAllDialogues"
      ]()[GL(0xc5e)]((kM) =>
        this["isNpcDialogue"](kM),
      );
    }
    [lI(0x1403)](kM) {
      const GM = lI;
      return this[GM(0x12ca)][GM(0x2f2)](kM);
    }
    [lI(0x5f7)](kM) {
      const GN = lI;
      return this[GN(0xc8c)]()["find"](
        (kN) => kN["npcId"] === kM,
      );
    }
    ["registerDialogue"](kM) {
      const GO = lI;
      this["dialoguesMap"][GO(0xa01)](
        kM["id"],
        kM,
      );
    }
    async [lI(0x864)](kM, kN, kO) {
      const GP = lI;
      let kQ = gk(kM);
      if (kO[GP(0xa4b)]) {
        let { requirements: kS } = kO;
        if (!cv[GP(0x4c7)](kS ?? {}, kQ)) {
          kM["sendMessage"]({
            "translate":
              GP(0xd4b) + aN["randomInt"](0x1, 0x6),
          });
          return;
        }
      }
      if (kO["addQuest"]) {
        let { questId: kT, requirements: kV } = kO[GP(0x57c)],
          kW = kQ[GP(0x17dd)][GP(0x784)](kT),
          kY = kQ[GP(0x17dd)]
            [
              "getCompletedQuestIds"
            ]()
            [GP(0x608)](kT),
          kZ = cv[GP(0x4c7)](kV ?? {}, kQ);
        if (!kW && !kY && kZ) {
          await kQ[GP(0x17dd)]["addQuest"](kT);
          return;
        }
      }
      let kR = new hp()
        [GP(0x415)](kO["title"] ?? "")
        [GP(0x170b)](
          kO["body"] ? this[GP(0x10b3)](kQ, kO[GP(0x170b)]) : "",
        )
        [GP(0x3df)](kO[GP(0x4bb)] ? GP(0x191c) : "");
      (kO["buttons"]?.[GP(0xcde)]((l0) => {
        const GQ = GP;
        let l1 = cv["check"](
          l0["requirements"] ?? {},
          kQ,
        );
        kR[GQ(0x3df)](l1 ? l0[GQ(0xf87)] : "", l0[GQ(0x1188)]);
      }),
        hm[GP(0x13f2)](() => {
          const GR = GP;
          kR[GR(0xda4)](kM)[GR(0x3a4)]((l0) => {
            const GS = GR;
            if (
              l0[GS(0x1227)] === 0x0 &&
              kO[
                "backButtonDialogue"
              ]
            ) {
              let l1 = this[GS(0x1403)](kO[GS(0x4bb)]);
              l1 &&
                this["showDialogue"](
                  kM,
                  kN,
                  l1,
                );
            }
            if (l0["selection"] && kO[GS(0x1777)]) {
              let l2 = kO[GS(0x1777)][l0[GS(0x1227)] - 0x1];
              this[GS(0x76d)](kM, kN, kO, l2);
            }
          });
        }));
    }
    [lI(0x560)](kM, kN, kO) {
      const GT = lI;
      let kQ = gk(kM),
        kR = [],
        kS = hy["getShop"](kO);
      if (kS) {
        for (let kT of kS[GT(0x18ca)](Number(kN["id"])))
          kR[GT(0xfef)]({
            "buttonText": {
              "rawtext": [
                { "translate": kT[GT(0x15a0)] },
                { "text": " " },
                ...(d9(kT[GT(0x18f5)], GT(0x8b0))[GT(0x109c)] ?? []),
                { "text": "
\u00a78" },
                {
                  "translate":
                    kT[GT(0x15a0)] + GT(0x569),
                },
                { "text": "

" },
                ...kT[GT(0x242)][GT(0x186b)](({ item: kV }) => ({
                  "rawtext": [
                    {
                      "translate": new hk(kV)[
                        GT(0x15a0)
                      ],
                    },
                    { "text": ", " },
                  ],
                })),
              ],
            },
            "iconPath":
              kT["iconPath"],
            "onClick": () => kS[GT(0x8ef)](kQ, kT),
          });
      }
      return {
        "buttons": kR,
        "title": GT(0x321),
      };
    }
    [lI(0x15d3)](kM, kN) {
      const GU = lI;
      let { skills: kO, trainingPoints: kQ } = gk(kM),
        kR = [];
      for (let kS of hj) {
        let { availableTrainers: kT, id: kV, price: kW, type: kY } = kS;
        if (
          !kT?.["includes"](kN) ||
          !kO[GU(0x10e0)](kV)
        )
          continue;
        let kZ = GU(0x155e) + kV,
          l0 = kO["hasSkill"](kV);
        kR[GU(0xfef)]({
          "buttonText": {
            "rawtext": [
              { "translate": kZ },
              { "text": " " },
              ...(l0
                ? [
                    { "text": "\u00a7a" },
                    { "translate": GU(0xeee) },
                  ]
                : (d9(kW ?? 0x0, GU(0x12ad))[GU(0x109c)] ?? [])),
              { "text": GU(0x76c) },
              {
                "translate":
                  GU(0x155e) + kV + GU(0x569),
              },
              { "text": " (" },
              { "translate": GU(0x88f) + kY },
              { "text": ")" },
            ],
          },
          "onClick": () => {
            const GV = GU;
            kW && kQ[GV(0xf4b)](kW) && kO[GV(0x6ff)](kV);
          },
        });
      }
      return {
        "buttons": kR,
        "title": GU(0x1571),
      };
    }
    [lI(0xf6a)](kM) {
      const GW = lI;
      return kM[GW(0x1129)] !== void 0x0;
    }
    [lI(0x76d)](kM, kN, kO, kQ) {
      const GX = lI;
      let { nextDialogue: kR, rewards: kS } = kQ;
      if ((kQ[GX(0xa5c)] && kQ[GX(0xa5c)](kM), kS)) {
        let kT = gk(kM);
        for (let kV of kS) {
          let kW = cx[GX(0x2f2)](kV[GX(0x180e)]);
          kW && new kW(kV)[GX(0xeec)](kT);
        }
      }
      if (kR) {
        let kY = kO[GX(0x6eb)]?.[GX(0x485)](({ id: kZ }) => kZ === kR);
        if (kY) {
          if (this[GX(0xf6a)](kO)) {
            if (kY["type"] === GX(0x15e7)) {
              let kZ = this[GX(0x15d3)](kM, kO[GX(0x1129)]);
              ((kY[GX(0x1777)] = kZ["buttons"]),
                (kY[GX(0x415)] = kZ[GX(0x415)]));
            }
            if (kY[GX(0x180e)] === GX(0xb8e)) {
              let l0 = this[
                "generateShopMenu"
              ](kM, kN, kY["id"]);
              ((kY[GX(0x1777)] = l0[GX(0x1777)]),
                (kY["title"] = l0["title"]));
            }
          }
          this["showDialogue"](kM, kN, kY);
        }
      }
    }
    ["resolveDialogueBody"](
      kM,
      kN,
    ) {
      const GY = lI;
      if (Array[GY(0x24f)](kN)) {
        for (let kO of kN)
          if (
            cv["check"](
              kO["requirements"],
              kM,
            )
          )
            return kO["text"];
        return "";
      }
      return kN;
    }
  },
  hA = new hz();
import {
  BlockVolume as hB,
  Player as hC,
  world as hD,
} from "@minecraft/server";
var hE = new Array(0x200),
  hF = [
    0x97, 0xa0, 0x89, 0x5b, 0x5a, 0xf, 0x83, 0xd, 0xc9, 0x5f, 0x60, 0x35, 0xc2,
    0xe9, 0x7, 0xe1, 0x8c, 0x24, 0x67, 0x1e, 0x45, 0x8e, 0x8, 0x63, 0x25, 0xf0,
    0x15, 0xa, 0x17, 0xbe, 0x6, 0x94, 0xf7, 0x78, 0xea, 0x4b, 0x0, 0x1a, 0xc5,
    0x3e, 0x5e, 0xfc, 0xdb, 0xcb, 0x75, 0x23, 0xb, 0x20, 0x39, 0xb1, 0x21, 0x58,
    0xed, 0x95, 0x38, 0x57, 0xae, 0x14, 0x7d, 0x88, 0xab, 0xa8, 0x44, 0xaf,
    0x4a, 0xa5, 0x47, 0x86, 0x8b, 0x30, 0x1b, 0xa6, 0x4d, 0x92, 0x9e, 0xe7,
    0x53, 0x6f, 0xe5, 0x7a, 0x3c, 0xd3, 0x85, 0xe6, 0xdc, 0x69, 0x5c, 0x29,
    0x37, 0x2e, 0xf5, 0x28, 0xf4, 0x66, 0x8f, 0x36, 0x41, 0x19, 0x3f, 0xa1, 0x1,
    0xd8, 0x50, 0x49, 0xd1, 0x4c, 0x84, 0xbb, 0xd0, 0x59, 0x12, 0xa9, 0xc8,
    0xc4, 0x87, 0x82, 0x74, 0xbc, 0x9f, 0x56, 0xa4, 0x64, 0x6d, 0xc6, 0xad,
    0xba, 0x3, 0x40, 0x34, 0xd9, 0xe2, 0xfa, 0x7c, 0x7b, 0x5, 0xca, 0x26, 0x93,
    0x76, 0x7e, 0xff, 0x52, 0x55, 0xd4, 0xcf, 0xce, 0x3b, 0xe3, 0x2f, 0x10,
    0x3a, 0x11, 0xb6, 0xbd, 0x1c, 0x2a, 0xdf, 0xb7, 0xaa, 0xd5, 0x77, 0xf8,
    0x98, 0x2, 0x2c, 0x9a, 0xa3, 0x46, 0xdd, 0x99, 0x65, 0x9b, 0xa7, 0x2b, 0xac,
    0x9, 0x81, 0x16, 0x27, 0xfd, 0x13, 0x62, 0x6c, 0x6e, 0x4f, 0x71, 0xe0, 0xe8,
    0xb2, 0xb9, 0x70, 0x68, 0xda, 0xf6, 0x61, 0xe4, 0xfb, 0x22, 0xf2, 0xc1,
    0xee, 0xd2, 0x90, 0xc, 0xbf, 0xb3, 0xa2, 0xf1, 0x51, 0x33, 0x91, 0xeb, 0xf9,
    0xe, 0xef, 0x6b, 0x31, 0xc0, 0xd6, 0x1f, 0xb5, 0xc7, 0x6a, 0x9d, 0xb8, 0x54,
    0xcc, 0xb0, 0x73, 0x79, 0x32, 0x2d, 0x7f, 0x4, 0x96, 0xfe, 0x8a, 0xec, 0xcd,
    0x5d, 0xde, 0x72, 0x43, 0x1d, 0x18, 0x48, 0xf3, 0x8d, 0x80, 0xc3, 0x4e,
    0x42, 0xd7, 0x3d, 0x9c, 0xb4,
  ];
for (let lD = 0x0; lD < 0x100; lD++) hE[0x100 + lD] = hE[lD] = hF[lD];
function hG(kM) {
  return kM * kM * kM * (kM * (kM * 0x6 - 0xf) + 0xa);
}
function hH(kM, kN, kO) {
  return kN + kM * (kO - kN);
}
function hI(kM, kN, kO, kQ) {
  let kR = kM & 0xf,
    kS = kR < 0x8 ? kN : kO,
    kT = kR < 0x4 ? kO : kR === 0xc || kR === 0xe ? kN : kQ;
  return ((kR & 0x1) === 0x0 ? kS : -kS) + ((kR & 0x2) === 0x0 ? kT : -kT);
}
function hJ(kM, kN, kO) {
  const GZ = lI;
  let kQ = Math[GZ(0x1498)](kM) & 0xff,
    kR = Math["floor"](kN) & 0xff,
    kS = Math[GZ(0x1498)](kO) & 0xff;
  ((kM -= Math[GZ(0x1498)](kM)),
    (kN -= Math[GZ(0x1498)](kN)),
    (kO -= Math[GZ(0x1498)](kO)));
  let kT = hG(kM),
    kV = hG(kN),
    kW = hG(kO),
    kY = hE[kQ] + kR,
    kZ = hE[kY] + kS,
    l0 = hE[kY + 0x1] + kS,
    l1 = hE[kQ + 0x1] + kR,
    l2 = hE[l1] + kS,
    l4 = hE[l1 + 0x1] + kS;
  return hH(
    kW,
    hH(
      kV,
      hH(kT, hI(hE[kZ], kM, kN, kO), hI(hE[l2], kM - 0x1, kN, kO)),
      hH(kT, hI(hE[l0], kM, kN - 0x1, kO), hI(hE[l4], kM - 0x1, kN - 0x1, kO)),
    ),
    hH(
      kV,
      hH(
        kT,
        hI(hE[kZ + 0x1], kM, kN, kO - 0x1),
        hI(hE[l2 + 0x1], kM - 0x1, kN, kO - 0x1),
      ),
      hH(
        kT,
        hI(hE[l0 + 0x1], kM, kN - 0x1, kO - 0x1),
        hI(hE[l4 + 0x1], kM - 0x1, kN - 0x1, kO - 0x1),
      ),
    ),
  );
}
import { system as hK } from "@minecraft/server";
var hL = class {
    [lI(0x283)](kM, kN, kO, kQ, kR) {
      const H0 = lI;
      (kN[H0(0x1261)](
        "tickingarea add " +
          kO["x"] +
          " " +
          kO["y"] +
          " " +
          kO["z"] +
          " " +
          kQ["x"] +
          " " +
          kQ["y"] +
          " " +
          kQ["z"] +
          " " +
          kM,
      ),
        typeof kR == H0(0x807) &&
          hK["runTimeout"](
            () => this[H0(0x13c4)](kM, kN),
            kR,
          ));
    }
    [lI(0x506)](kM, kN, kO, kQ, kR) {
      const H1 = lI;
      this[H1(0x283)](
        kM,
        kN,
        new l(kO["x"] - kQ, kO["y"] - kQ, kO["z"] - kQ),
        new l(kO["x"] + kQ, kO["y"] + kQ, kO["z"] + kQ),
        kR,
      );
    }
    [lI(0x13c4)](kM, kN) {
      const H2 = lI;
      kN[H2(0x1261)](H2(0x995) + kM);
    }
  },
  hM = new hL(),
  hN = class lE {
    static ["cloudsQueueSet"] =
      new Set();
    static [lI(0x5bb)] = !0x1;
    static [lI(0x1673)](kM) {
      const H3 = lI;
      let kN = cN(b5[H3(0x14b7)][H3(0x17ce)])[
        "getRegion"
      ](H3(0x11f2));
      if (kN) {
        let kO = aG[
          "getNearbyChunks"
        ](kN["dimension"], kM, 0x5);
        if (kN[H3(0x1209)](kM)) {
          for (let kQ of kO)
            !kQ[H3(0xa13)] &&
              !lE[H3(0x125d)][H3(0x184f)](kQ) &&
              lE["cloudsQueueSet"][
                H3(0x5bc)
              ](kQ);
        }
      }
    }
    static *[lI(0x159d)]() {
      const H4 = lI;
      lE[H4(0x5bb)] = !0x0;
      for (let kM of lE[
        "cloudsQueueSet"
      ])
        (yield* lE[H4(0x1708)](kM), lE[H4(0x125d)][H4(0x474)](kM));
      lE[H4(0x5bb)] = !0x1;
    }
    static *["generateCloud"](kM) {
      const H5 = lI;
      if (kM[H5(0xa13)] || !kM["isLoaded"]) return;
      let kN = 0xc0,
        kO = 0xb4,
        kQ = 0x12,
        kR = 0x14,
        kS = 0xc350,
        kT = 0xc350,
        kV = 0x96,
        kW = 0x32;
      function kY(kZ, l0, l1) {
        const H6 = H5;
        let l2 = Math[H6(0xdb2)](
          0x0,
          Math[H6(0x1f5)](0x1, (l1 - kZ) / (l0 - kZ)),
        );
        return l2 * l2 * (0x3 - 0x2 * l2);
      }
      for (let kZ = 0x0; kZ < 0x10; kZ++)
        for (let l0 = 0x0; l0 < 0x10; l0++) {
          let l1 = kM[H5(0x15eb)]["x"] + kZ,
            l2 = kM[H5(0x15eb)]["z"] + l0,
            l4 = l1 - kS,
            l5 = l2 - kT,
            l6 = Math[H5(0x3e2)](l4 * l4 + l5 * l5),
            l7 = 0x1 - kY(kV - kW, kV, l6),
            l8 = kN * (0x1 - l7) + kO * l7,
            l9 = hJ(l1 / kR, 0x0, l2 / kR),
            lb = Math[H5(0x1498)](l9 * kQ) + l8,
            lc = new hB(new l(l1, lb, l2), new l(l1, lb + 0x2, l2));
          yield;
          try {
            (kM[H5(0x102a)][H5(0x25c)](lc, H5(0x1217), {
              "blockFilter": {
                "includeTypes": [H5(0x58e)],
              },
            }),
              (kM[H5(0xa13)] = !0x0));
          } catch {
            return;
          }
        }
    }
  };
(bH["on"](lI(0x360), ({ entity: kM, region: kN }) => {
  const H7 = lI;
  kN["id"] === "other_world" &&
    kM instanceof hC &&
    (kM[H7(0x13fe)](H7(0x26b)),
    kM[H7(0x1261)](
      "fog @s push dbe:fog_other_world other_world",
    ),
    kM[H7(0x12c1)](H7(0x15b6), { "fade": 0x2 }));
}),
  bH["on"](lI(0x14e7), ({ entity: kM, region: kN }) => {
    const H8 = lI;
    kN["id"] === H8(0x11f2) &&
      kM instanceof hC &&
      (kN[H8(0x102a)] !== kM[H8(0x102a)]
        ? (kM[H8(0x1261)](
            "fog @s remove other_world",
          ),
          kM[H8(0x12c1)]("", { "fade": 0x1 }))
        : kN[H8(0x8d7)](kM));
  }),
  bH["on"](lI(0x7fb), async ({ region: kM }) => {
    const H9 = lI;
    if (
      kM["id"] === "other_world" &&
      !hD[H9(0x1573)](H9(0xf03))
    ) {
      let kN = new l(0xc350, 0x0, 0xc350);
      (hM[H9(0x506)](H9(0x676), kM[H9(0x102a)], kN, 0x4, 0x4b0),
        await aG[H9(0x4f3)](kM[H9(0x102a)], kN),
        hD[H9(0x757)][H9(0x13b9)](
          H9(0x814),
          kM[H9(0x102a)],
          new l(0xc331, 0xc1, 0xc33a),
        ),
        hD["structureManager"][
          H9(0x13b9)
        ](H9(0x121c), kM[H9(0x102a)], new l(0xc331, 0xc1, 0xc326)),
        hD[
          "setDynamicProperty"
        ](H9(0xf03), !0x0));
    }
  }));
import { ActionFormData as hO } from "@minecraft/server-ui";
var hP = class {
    constructor(kM, ...kN) {
      const Hb = lI;
      this[Hb(0x10f8)] = kM;
    }
    ["actionFormData"] = new hO();
    ["buttonCallbacks"] = [];
    [lI(0x8ee)] = [];
    ["addButton"](kM, kN, kO) {
      const Hc = lI;
      return (
        this[Hc(0x1167)]["button"](
          kM,
          kO?.["iconPatch"],
        ),
        this[Hc(0xfec)][Hc(0xfef)](kN || (() => {})),
        this
      );
    }
    async [lI(0x353)](kM = !0x1) {
      const Hf = lI;
      for (;;) {
        let kN = await this[Hf(0x1167)][Hf(0xda4)](this[Hf(0x10f8)]);
        if (
          kN[Hf(0x1227)] !== void 0x0 &&
          kN["selection"] >= 0x0
        ) {
          let kO = this[Hf(0xfec)][kN[Hf(0x1227)]];
          kO && kO();
        }
        if (kN[Hf(0xede)] !== Hf(0x469) || !kM)
          return (
            this[
              "responseCallbacks"
            ][Hf(0xcde)]((kQ) => kQ(kN)),
            kN
          );
      }
    }
    [lI(0x16a3)](kM) {
      const Hg = lI;
      return (this[Hg(0x1167)][Hg(0x170b)](kM), this);
    }
    [lI(0xea8)](kM) {
      const Hh = lI;
      return (this[Hh(0x1167)][Hh(0x415)](kM), this);
    }
    ["shouldDisplayForm"]() {
      return !0x0;
    }
    ["onResponse"](kM) {
      const Hj = lI;
      this[Hj(0x8ee)][Hj(0xfef)](kM);
    }
  },
  hQ = class extends hP {
    static ["lastMenuId"] = new WeakMap();
    constructor(kM) {
      const Hk = lI;
      (super(kM), this[Hk(0x1388)]());
    }
    [lI(0x1388)]() {
      const Hm = lI;
      let { initiator: kM } = this;
      (this["addButton"]("", () =>
        c4[Hm(0xa28)](kM, ""),
      ),
        this["addButton"]("", () =>
          c4[Hm(0xa28)](kM, Hm(0xe43)),
        ),
        this[Hm(0x775)]("", () =>
          c4["displayForm"](kM, Hm(0x15e7)),
        ),
        this[Hm(0x775)]("", () =>
          c4[Hm(0xa28)](kM, "quest_list"),
        ),
        this["addButton"]("", () =>
          c4[Hm(0xa28)](kM, Hm(0x161b)),
        ),
        this[Hm(0x775)]("", () => c4[Hm(0xa28)](kM, Hm(0x231))),
        this[Hm(0x775)]("", () => c4[Hm(0xa28)](kM, "")),
        this[Hm(0x775)]("", () =>
          c4["displayForm"](kM, ""),
        ),
        this[Hm(0x775)]("", () => c4[Hm(0xa28)](kM, "")),
        this[Hm(0x775)]("", () => c4[Hm(0xa28)](kM, "")));
    }
    [lI(0xb7b)]() {
      const Hp = lI;
      return this[Hp(0x10f8)][Hp(0x1435)](Hp(0x14fa))
        ? (c4[Hp(0xa28)](
            this["initiator"],
            Hp(0x1923),
          ),
          !0x1)
        : !0x0;
    }
  };
function hR(kM) {
  const Hq = lI;
  let kN =
    hQ[Hq(0x1441)]["get"](kM) ??
    "statistics";
  c4["displayForm"](kM, kN);
}
function hS(kM) {
  const Hu = lI;
  let {
      concentrationTraining: kN,
      health: kO,
      ki: kQ,
      kiSense: kR,
      quests: kS,
      stamina: kT,
      statusIndicator: kV,
      zeni: kW,
    } = kM,
    kY = [];
  if (kR[Hu(0xf85)]) {
    let kZ = kR[Hu(0xb04)]();
    kZ &&
      kY[Hu(0xfef)](...kR[Hu(0x561)](kZ)["rawtext"], {
        "text": "

",
      });
  }
  (kS[Hu(0x13bf)]()[Hu(0x6e9)] &&
    kY[Hu(0xfef)](...kS[Hu(0x10df)]()[Hu(0x109c)]),
    kN[Hu(0x557)] && kY[Hu(0xfef)](...kN[Hu(0x561)]()[Hu(0x109c)]),
    kY["length"] && kM[Hu(0x193c)][Hu(0x1301)][Hu(0x91e)](kY),
    kO[Hu(0x4e8)](),
    kQ[Hu(0x4e8)](),
    kT["updateBar"](),
    kV[Hu(0x1193)](),
    kW[Hu(0x16a5)]());
}
var hT = [lI(0x734), lI(0x34d), lI(0x10f7)],
  hU = {
    "dbe:change_hair": lI(0x1867),
    "dbe:functions":
      "main_functions",
  };
function hV(kM) {
  const Hv = lI;
  v[Hv(0x13f2)](() => {
    const Hw = Hv;
    (kM[Hw(0xd77)]({ "translate": Hw(0x6ed) }),
      kM[Hw(0x16c)](Hw(0x2c2)));
  });
}
var hW = class {
  constructor() {
    const Hx = lI;
    let { afterEvents: kM, beforeEvents: kN } = y;
    (kM[Hx(0x717)]["subscribe"](this[Hx(0x1354)]),
      kM[Hx(0x216)][Hx(0xd60)](this[Hx(0x680)]),
      kM[Hx(0x302)][Hx(0xd60)](
        this[
          "afterEntitySpawn"
        ],
      ),
      kM[Hx(0x568)][Hx(0xd60)](this[Hx(0x1315)]),
      kM[Hx(0xcd9)]["subscribe"](this[Hx(0x712)]),
      kM[Hx(0x170e)][Hx(0xd60)](
        this[
          "afterItemStopUse"
        ],
      ),
      kM[Hx(0xec8)][Hx(0xd60)](this[Hx(0x4af)]),
      kM[Hx(0x8dd)][Hx(0xd60)](this[Hx(0x12ef)]),
      kM["playerPlaceBlock"][
        "subscribe"
      ](
        this[
          "afterPlayerPlaceBlock"
        ],
      ),
      kM["playerSpawn"][
        "subscribe"
      ](
        this[
          "afterPlayerSpawn"
        ],
      ),
      kM[Hx(0xadf)]["subscribe"](
        this[
          "afterPlayerSwingStart"
        ],
      ),
      kM[Hx(0x850)][Hx(0xd60)](this[Hx(0xf9c)]),
      kM[Hx(0x12c0)][Hx(0xd60)](
        this[
          "afterProjectileHitEntity"
        ],
      ),
      kM[Hx(0x10b2)][Hx(0xd60)](
        this["afterWorldLoad"],
      ),
      kN[Hx(0x1840)][Hx(0xd60)](
        this[
          "beforeEntityHurt"
        ],
      ),
      kN[Hx(0xab0)]["subscribe"](this[Hx(0x1552)]),
      kN["explosion"][Hx(0xd60)](this[Hx(0x120b)]),
      kN[Hx(0x890)]["subscribe"](this[Hx(0x8b5)]),
      kN[
        "playerInteractWithEntity"
      ]["subscribe"](this[Hx(0x10cf)]),
      kN[Hx(0x8a4)]["subscribe"](this[Hx(0x6b6)]),
      v[Hx(0x230)](this[Hx(0x153b)]));
  }
  [lI(0x1354)]({ damageSource: kM, deadEntity: kN }) {
    const Hy = lI;
    let kO = fy(kN);
    (kO instanceof gj &&
      (kO[Hy(0x17dd)]
        ["getActiveQuests"]()
        [Hy(0xcde)]((kQ) => kQ["stopQuest"]()),
      kN[Hy(0x106c)](Hy(0x26b))),
      bH["dispatch"](
        "entity_died",
        {
          "entity": kN,
          "damageSource": kM,
          "dbeEntity": kO,
        },
      ));
  }
  [lI(0x680)]({ damagingEntity: kM, hitEntity: kN }) {
    const HA = lI;
    let kO = fy(kM);
    kO &&
      kO instanceof gj &&
      kN[HA(0x1350)] === HA(0x7dc) &&
      kO[HA(0x1423)]["claimOrb"](kN);
  }
  ["afterEntitySpawn"]({
    cause: kM,
    entity: kN,
  }) {
    const HB = lI;
    if (
      !kN[HB(0x651)] ||
      kM !== "Spawned" ||
      kN["typeId"] ===
        "minecraft:item"
    )
      return;
    if (
      cN(kN["dimension"])[
        "isProtectedLocation"
      ](kN[HB(0x430)])
    ) {
      if (fy(kN)?.[HB(0x78d)] ?? !0x1) return;
      let kO = kN[HB(0x15cf)](HB(0x1675))?.[HB(0x2b0)]() || [];
      if (
        ["inanimate", HB(0x1419), HB(0xfaa)][
          HB(0xef4)
        ]((kQ) => kO[HB(0x608)](kQ))
      )
        return;
      kN[HB(0x1596)]();
    }
  }
  [lI(0x1315)]({ source: kM, itemStack: kN }) {
    const HC = lI;
    let kO = gk(kM);
    aP[HC(0x183)](kN) &&
      hh["applyFoodEffect"](
        kO,
        kN,
      );
  }
  [lI(0x712)]({ itemStack: kM, source: kN }) {
    const HD = lI;
    let kO = fy(kN);
    if (kO instanceof gj && kM?.[HD(0x1350)] === HD(0x10f7)) {
      if (
        kO[HD(0xb5c)] ||
        kO[HD(0x3a6)][HD(0xf93)][HD(0x15c1)] ||
        kO[HD(0x17b0)]
      )
        return;
      let { selectedSkill: kQ } = kO[HD(0x454)];
      kQ instanceof dX && kQ[HD(0x9d1)]();
    }
  }
  [lI(0x145b)]({ itemStack: kM, source: kN }) {
    const HE = lI;
    let kO = fy(kN);
    if (kO instanceof gj && kM?.[HE(0x1350)] === HE(0x10f7)) {
      let { selectedSkill: kQ } = kO[HE(0x454)];
      kQ instanceof dX && kQ["stopCharge"]();
    }
  }
  async [lI(0x4af)]({ source: kM, itemStack: kN }) {
    const HF = lI;
    let { hasInitialized: kO, isActionBlocked: kQ } = gk(kM);
    if (!kQ) {
      if (kO) {
        let kR = hU[kN[HF(0x1350)]];
        if (kN[HF(0x1350)] === HF(0x734)) {
          hR(kM);
          return;
        }
        kR && c4[HF(0xa28)](kM, kR);
      } else c4[HF(0xa28)](kM, HF(0x10fb));
    }
  }
  [lI(0x12ef)]({ itemStack: kM, player: kN, slot: kO }) {
    const HG = lI;
    !kM ||
      !kM[HG(0x16c4)](
        "dbe:keep_on_death",
      ) ||
      kM["keepOnDeath"] ||
      ((kM[HG(0xa07)] = !0x0),
      kN[HG(0x15cf)]("inventory")?.[HG(0x733)][
        "setItem"
      ](kO, kM));
  }
  [lI(0x10a8)]({ player: kM }) {
    const HH = lI;
    (gk(kM)[HH(0xee5)](),
      kM["hasTag"](HH(0x26b)) &&
        v["runTimeout"](() => {
          const HI = HH;
          let kN = cN(
            b5["dimensions"][HI(0x17ce)],
          )["getRegion"](HI(0x11f2));
          (kM["setProperty"](HI(0xabe), !0x0),
            kN && kN[HI(0x8d7)](kM));
        }, 0x14));
  }
  [lI(0xc08)](kM) {
    const HJ = lI;
    y[HJ(0x1364)]["showTags"] = !0x1;
  }
  [lI(0xf9c)]({ dimension: kM, location: kN, projectile: kO }) {
    const HK = lI;
    if (kO[HK(0x1350)] === HK(0x9eb)) {
      let kQ = dU(kO);
      kQ &&
        gT["explodeAttack"](kQ, kM, kN);
    }
  }
  [lI(0x17b8)](kM) {
    const HL = lI;
    let { dimension: kN, location: kO, projectile: kQ } = kM;
    if (kQ[HL(0x1350)] === HL(0x9eb)) {
      let kR = dU(kQ);
      if (kR) {
        let { entity: kS } = kM[HL(0x11bb)]();
        gT[HL(0x1469)](kR, kN, kO, kS);
      }
    }
  }
  ["afterPlayerPlaceBlock"](
    kM,
  ) {
    const HM = lI;
    let { dimension: kN, location: kO } = kM["block"];
    if (
      !cN(kN)["canPlayerBuild"](
        kM[HM(0x193c)],
        kO,
      )
    ) {
      (kM["block"][HM(0x117b)](HM(0x58e)), hV(kM[HM(0x193c)]));
      return;
    }
  }
  [lI(0xe4d)]({ player: kM }) {
    const HN = lI;
    let kN = gk(kM),
      { transformations: kO } = kN,
      { currentTransformation: kQ } = kO;
    (kN["guard"][HN(0x52d)](0x3e8), kQ[HN(0x15c1)] && eI(kN));
  }
  [lI(0x70e)](kM) {
    const HO = lI;
    gp[HO(0x182a)](kM);
  }
  ["beforeEntityRemove"]({
    removedEntity: kM,
  }) {
    const HP = lI;
    (d8(kM) && fx[HP(0x3f0)](kM),
      kM[HP(0x1350)] ===
        "dbe:ki_attack" &&
        dT[HP(0x3f0)](kM));
  }
  [lI(0x120b)](kM) {
    const HQ = lI;
    let kN = kM[HQ(0x15e6)]();
    for (let { dimension: kO, location: kQ } of kN)
      if (((kM[HQ(0xfcd)] = cN(kO)[HQ(0xcb5)](kQ)), kM[HQ(0xfcd)])) break;
  }
  ["beforePlayerInteractWithBlock"](
    kM,
  ) {
    const HR = lI;
    let { dimension: kN, location: kO } = kM[HR(0xd3d)];
    if (
      !kM[HR(0xd3d)][HR(0x1412)]()[HR(0x608)](HR(0x9df)) &&
      !cN(kN)[HR(0x1084)](kM["player"], kO)
    ) {
      kM[HR(0xfcd)] = !0x0;
      return;
    }
  }
  [lI(0x10cf)](kM) {
    const HS = lI;
    let { itemStack: kN, player: kO, target: kQ } = kM,
      kR = gk(kO),
      { quests: kS } = kR,
      kT = kS["getActiveQuests"]();
    if (kN?.[HS(0x16c4)](HS(0x786))) {
      ((kM[HS(0xfcd)] = !0x0),
        v[HS(0x13f2)](() => gx[HS(0xfa8)](kO, kN, kQ[HS(0x430)])));
      return;
    }
    for (let kW of kT) {
      let kY = kW[HS(0x2b8)]();
      for (let kZ of kY) {
        if (
          kZ instanceof gH &&
          kZ["deliverToNpc"] ===
            kQ[HS(0x1350)] &&
          kZ[HS(0x100c)]
        ) {
          kZ[HS(0x7db)]();
          return;
        }
        if (
          kZ instanceof fD &&
          kZ[HS(0x3ee)] === kQ[HS(0x1350)] &&
          (kZ[HS(0x17b1)](), kZ[HS(0x10f6)])
        )
          return;
      }
    }
    for (let { sourceId: l0 } of r)
      if (l0 === kQ[HS(0x1350)]) {
        h9[
          "handleWishSession"
        ](kO, kQ);
        return;
      }
    let kV = hA[HS(0x5f7)](kQ[HS(0x1350)]);
    kV &&
      (hA[HS(0x864)](kO, kQ, kV),
      v["run"](() => {
        const HT = HS;
        (kO[HT(0x16c)]("random.pop"),
          kQ[HT(0x1733)](HT(0x4a8), { "players": [kO] }));
      }));
  }
  [lI(0x6b6)](kM) {
    const HU = lI;
    let { dimension: kN, location: kO } = kM[HU(0xd3d)];
    if (
      !kM[HU(0xd3d)]["getTags"]()[HU(0x608)](HU(0x9df)) &&
      !cN(kN)["canPlayerBuild"](
        kM["player"],
        kO,
      )
    ) {
      ((kM[HU(0xfcd)] = !0x0), hV(kM[HU(0x193c)]));
      return;
    }
  }
  ["onTickEvent"]() {
    const HV = lI;
    let kM = s[HV(0xee6)]()[HV(0x186b)]((kS) => y[HV(0x41e)](kS[HV(0x1350)])),
      { currentTick: kN } = v,
      kO = kN % 0x14 === 0x0,
      kQ = kN % 0x32 === 0x0,
      kR = kN % 0x258 === 0x0;
    for (let kS of kM) {
      let kT = kS[HV(0x400)]();
      for (let kV of kT) {
        if (kV["typeId"] === HV(0x9eb)) {
          dW[HV(0xce6)](kV);
          continue;
        }
        let kW = fy(kV);
        if (!kW) continue;
        let { cooldowns: kY, guard: kZ, health: l0 } = kW;
        if ((kQ && l0[HV(0x4a4)](), kV instanceof u && kW instanceof gj)) {
          let l1 = aM[HV(0xa2f)](kV, t[HV(0x74a)]);
          if (
            (kZ[HV(0x1483)](),
            gO(kV),
            l1?.[HV(0x1350)] ===
              "dbe:dragon_radar" &&
              hc[HV(0x11c7)](kV),
            kO)
          ) {
            let {
              skillsContainer: l2,
              transformations: l4,
              masterManager: l5,
            } = kW;
            (l1?.[HV(0x1350)] === HV(0x10f7) &&
              kV[HV(0x16f3)] &&
              l2[HV(0x182)](),
              kS["id"] === HV(0x12d8) &&
                hN["addToQueue"](kV[HV(0x430)]),
              kW[HV(0x516)](),
              fU["fusionHandler"](kW),
              l5[HV(0x189a)](),
              l4[
                "updateAvailableTransformations"
              ](),
              cO[HV(0x11d0)](kV),
              aP[HV(0x619)](kV, hT),
              hS(kW),
              hX(kW));
          }
          if (kR) {
            let l6 = kY["getCooldown"](
                HV(0x116f),
              ),
              l7 = kY[HV(0x27a)](HV(0x1c2));
            (l6?.[HV(0x922)]() &&
              (kY[HV(0x43c)](HV(0x116f)),
              kV[HV(0xd77)]({
                "translate": HV(0x860),
              })),
              l7?.[HV(0x922)]() && kW[HV(0xad7)]());
          }
        }
      }
    }
    if (kO) {
      for (let l8 of gE[
        "getDragonBalls"
      ]())
        l8["updateBalls"]();
      hN[HV(0x5bb)] || v[HV(0xca7)](hN[HV(0x159d)]());
    }
  }
};
function hX(kM) {
  const HW = lI;
  let { dimension: kN, location: kO } = kM["player"],
    kQ = kN["getEntities"]({
      "location": kO,
      "maxDistance": 0x10,
    });
  for (let kR of kQ)
    for (let kS of kM["quests"][HW(0x13bf)]())
      kS[HW(0xad8)](kR) &&
        kM["player"][HW(0xf02)](
          "dbe:task_warn",
          kR[HW(0xb6e)](),
        );
}
var hY = new hW(),
  hZ = class extends hQ {
    constructor(kM) {
      const HX = lI;
      super(kM);
      let kN = gk(kM),
        { race: kO, transformations: kQ } = kN;
      (hQ[HX(0x1441)][HX(0xa01)](kM, HX(0x3a6)), this[HX(0xea8)](HX(0xaeb)));
      for (let kR of kQ[HX(0x6ab)]) {
        let kS = {
          "rawtext": [
            {
              "translate":
                kO["id"] +
                ".transformation." +
                kR["id"],
            },
            { "text": "

" },
            {
              "translate":
                kO["id"] +
                HX(0x172b) +
                kR["id"] +
                ".description",
            },
          ],
        };
        this["addButton"](
          kS,
          () => kQ[HX(0x172e)](kR["id"])?.[HX(0x12ed)](),
          {
            "iconPatch": kQ[HX(0x11e9)](
              kR["id"],
            )
              ? ""
              : HX(0x1614),
          },
        );
      }
    }
  },
  i0 = class extends hP {
    constructor(kM) {
      const HY = lI;
      super(kM);
      let { alignment: kN } = gk(kM);
      (this[HY(0xea8)](HY(0x3cc)),
        this["setBody"](
          "ui.dbe.alignmentQuestion.text",
        ),
        this["addButton"](HY(0x1087), () =>
          kN[HY(0x76a)](0x5),
        ),
        this[HY(0x775)](HY(0xe86), () =>
          kN["removeAlignment"](
            0x1,
          ),
        ),
        this[HY(0x775)](HY(0xa45), () => kN[HY(0xc5c)](0x5)),
        this["onResponse"]((kO) => {
          const HZ = HY;
          kO[HZ(0x331)] ||
            this[
              "skipAlignmentQuestion"
            ]();
        }));
    }
    [lI(0x7f0)]() {
      const I0 = lI;
      (this[I0(0x10f8)]["removeTag"](
        "dbe_alignment_question",
      ),
        c4[I0(0xa28)](this[I0(0x10f8)], I0(0x166d)));
    }
  },
  i1 = class lF extends hP {
    constructor(kM, kN = 0x1) {
      const I1 = lI;
      (super(kM),
        (this[
          "selectedRaceIndex"
        ] = kN));
      let kO = eN[I1(0x4d7)]()[kN][I1(0x1842)]();
      if (!kO) return;
      kM[I1(0x36a)]("dbe:race", kO["id"]);
      let { playerCustomization: kQ } = gk(this[I1(0x10f8)]);
      ((kQ[I1(0x156c)] = kN),
        kQ[I1(0xd9a)](),
        this[I1(0xea8)](I1(0x17a6)),
        this[I1(0x16a3)]({
          "rawtext": [
            {
              "translate": I1(0x9dd),
              "with": {
                "rawtext": [
                  {
                    "rawtext": [
                      {
                        "translate":
                          "" + kO["id"],
                      },
                      { "text": "

" },
                    ],
                  },
                  {
                    "rawtext": [
                      {
                        "translate":
                          kO["id"] +
                          ".description",
                      },
                      { "text": "

" },
                    ],
                  },
                ],
              },
            },
          ],
        }),
        this[I1(0x775)](
          this[I1(0x399)]
            ? " "
            : "ui.dbe.bigPreviousButton",
          () => this[I1(0x579)](kN - 0x1),
        ),
        this[I1(0x775)](
          "ui.dbe.selectRace.selectButton",
          async () => {
            const I2 = I1;
            for (;;) {
              let kR = await new i2(kM)[I2(0x353)](!0x0);
              if (kR && Number(kR[I2(0x1227)]) <= 0x1) {
                kR["selection"] === 0x1 &&
                  this[I2(0x14a2)](kO["id"]);
                break;
              }
            }
          },
        ),
        this[I1(0x775)](
          this["lockRace"] ? " " : I1(0x1530),
          () => this[I1(0x579)](kN + 0x1),
        ));
    }
    [lI(0x399)] = !0x1;
    [lI(0x14a2)](kM) {
      const I3 = lI;
      let kN = gk(this[I3(0x10f8)]);
      (kN[I3(0x1415)](kM), kN[I3(0x1684)]());
    }
    [lI(0x579)](kM) {
      const I4 = lI;
      let kN = eN[I4(0x4d7)]()["length"],
        kO = this[I4(0x399)] ? this[I4(0x1482)] : (kM + kN) % kN;
      new lF(this[I4(0x10f8)], kO)[I4(0x353)]();
    }
  },
  i2 = class extends hP {
    constructor(kM) {
      const I5 = lI;
      super(kM);
      let { playerCustomization: kN } = gk(kM);
      (this["setTitle"](I5(0x2c0)),
        this[I5(0x775)](I5(0x191c), () =>
          new i1(kM, kN[I5(0x156c)])[I5(0x353)](),
        ),
        this["addButton"](
          "ui.dbe.customization.confirmButton",
          () => {},
        ),
        this[I5(0x16a3)](this[I5(0x1611)]()));
    }
    [lI(0x1611)]() {
      const I6 = lI;
      let { playerCustomization: kM } = gk(
          this["initiator"],
        ),
        { activeCustomizations: kN, gender: kO } = kM,
        kQ = [];
      if (kN[I6(0x1783)]) {
        kQ["push"](
          { "translate": I6(0xc70) },
          { "text": "
" },
        );
        let kR = kM[I6(0x1796)] === "male" ? I6(0x1012) : I6(0x28b);
        (this["addButton"](" ", () =>
          kM["setGender"](kR),
        ),
          this[I6(0x775)](" ", () => kM[I6(0xc59)](kR)));
      }
      for (let kS in kN[I6(0x7a3)]) {
        let kT = kM[I6(0x513)](kS);
        if (
          !kT ||
          (kT[I6(0xa26)] &&
            !kT["activeGenders"][
              I6(0x608)
            ](kO)) ||
          (kT["type"] === "variant"
            ? kT[I6(0x10b7)]
            : kT[I6(0x103d)][I6(0x6e9)]) <= 0x1
        )
          continue;
        kQ[I6(0xfef)](
          { "translate": I6(0x5aa) + kS },
          { "text": "
" },
        );
        let kV =
          kM["getOptionValue"](kS);
        (this[I6(0x775)](" ", () => kM[I6(0x1547)](kS, kV - 0x1)),
          this["addButton"](" ", () =>
            kM[I6(0x1547)](kS, kV + 0x1),
          ));
      }
      return kQ[I6(0x6e9)] ? { "rawtext": kQ } : "";
    }
  },
  i3 = class extends hP {
    ["dbePlayer"];
    [lI(0x15e7)];
    ["slots"] = new Array(0x11)["fill"](void 0x0);
    constructor(kM, kN = 0x0) {
      const I7 = lI;
      (super(kM),
        (this["dbePlayer"] = gk(kM)),
        (this[I7(0x15e7)] =
          this["dbePlayer"][I7(0x15e7)]),
        this[I7(0xea8)](I7(0xa9e)));
      let kO = this["skills"][I7(0x1891)]();
      (kN === 0x0 &&
        (this[I7(0x19b)][0x1] =
          this[
            "getSelectTransformationButtonConfig"
          ]()),
        kN === 0x1 &&
          (this[I7(0x19b)][0x7] =
            this[
              "getTailModeButtonOptions"
            ]()));
      let kQ = kN * 0x9,
        kR = kQ + 0x8;
      for (let kS of kO) {
        let kT = kS[I7(0x1517)];
        if (
          kT === void 0x0 ||
          kT < kQ ||
          kT > kR ||
          !cv[I7(0x4c7)](kS[I7(0xa4b)], this[I7(0x110a)])
        )
          continue;
        let kV = kT - kQ;
        switch (kS["id"]) {
          case I7(0x121a):
            this[I7(0x19b)][kV] = this[I7(0x604)]();
            break;
          case I7(0x1444):
            this[I7(0x19b)][kV] = this[I7(0x4f7)]();
            break;
          default:
            this[I7(0x19b)][kV] =
              this[
                "getSkillToggleButtonConfig"
              ](kS);
            break;
        }
      }
      for (let kW = 0x0; kW < this["slots"][I7(0x6e9)]; kW++) {
        if (kW === 0x4) {
          this[I7(0x775)](I7(0x4b8));
          continue;
        }
        let kY = this["slots"][kW];
        kY
          ? this[I7(0x775)](kY[I7(0x819)], kY[I7(0x10fe)])
          : this[I7(0x775)](" ");
      }
    }
    [lI(0x1243)](kM) {
      const I8 = lI;
      return {
        "text": {
          "rawtext": [
            {
              "translate":
                "skill." + kM["id"],
            },
            { "text": " " },
            {
              "translate":
                I8(0x155e) +
                (kM[I8(0x1710)] ? "enabled" : I8(0xb4d)),
            },
          ],
        },
        "callback": () =>
          kM["isEnabled"]
            ? kM[I8(0xf13)]()
            : kM[I8(0x673)](),
      };
    }
    [lI(0x604)]() {
      const I9 = lI;
      let kM = this[I9(0x15e7)][I9(0x143f)](I9(0x121a));
      if (kM instanceof ev)
        return {
          "text":
            kM[
              "getTranslationKey"
            ](),
          "callback": () =>
            kM[
              "increaseMultiplier"
            ](),
        };
    }
    [lI(0x1b4)]() {
      const Ib = lI;
      let { race: kM, transformations: kN } =
          this["dbePlayer"],
        kO =
          kN[
            "getAvailableTransformations"
          ]();
      return {
        "text":
          kM["id"] + Ib(0x172b) + kN[Ib(0x102f)]["id"],
        "callback": () => {
          const Ic = Ib;
          let kQ =
            (kO[Ic(0x11c6)](
              kN[
                "selectedTransformation"
              ],
            ) +
              0x1) %
            kO[Ic(0x6e9)];
          kN[Ic(0x397)] = kO[kQ]["id"];
        },
      };
    }
    [lI(0xa25)]() {
      const If = lI;
      let { hasTail: kM, race: kN } = this[If(0x110a)];
      if (kN["id"] !== If(0x1645) || !kM) return;
      let kO = this[If(0x10f8)][If(0x10c1)](
        "dbe:tail_curled",
      );
      return {
        "text": {
          "rawtext": [
            {
              "translate": If(0x1634),
              "with": {
                "rawtext": [
                  {
                    "translate":
                      "tailMode." +
                      (kO ? If(0x1198) : If(0x1915)),
                  },
                ],
              },
            },
          ],
        },
        "callback": () =>
          this[If(0x10f8)]["setProperty"](
            If(0x5a4),
            !kO,
          ),
      };
    }
    [lI(0x4f7)]() {
      const Ig = lI;
      let kM = this[Ig(0x15e7)][Ig(0x143f)](Ig(0x1444));
      if (kM instanceof eG)
        return {
          "text": {
            "rawtext": [
              { "translate": Ig(0x198) },
              { "text": " " },
              {
                "translate":
                  "skill." +
                  (kM[Ig(0x1710)] ? Ig(0x129c) : Ig(0xb4d)),
              },
            ],
          },
          "callback": () => {
            const Ih = Ig;
            let { currentTransformation: kN } =
              this["dbePlayer"][Ih(0x3a6)];
            kN[Ih(0x15c1)] ||
              (kM[Ih(0x1710)] ? kM[Ih(0xf13)]() : kM[Ih(0x673)]());
          },
        };
    }
  },
  i4 = class extends i3 {
    constructor(kM) {
      const Ij = lI;
      (super(kM, 0x0),
        this[Ij(0x1389)]((kN) => {
          const Ik = Ij;
          (!kN[Ik(0x331)] &&
            kN[Ik(0x1227)] !== 0x4 &&
            c4[Ik(0xa28)](
              this["initiator"],
              Ik(0x177),
            ),
            kN[Ik(0x1227)] === 0x4 &&
              c4["displayForm"](
                this[Ik(0x10f8)],
                Ik(0x8de),
              ));
        }));
    }
  },
  i5 = class extends i3 {
    constructor(kM) {
      const Im = lI;
      (super(kM, 0x1),
        this[Im(0x1389)]((kN) => {
          const Ip = Im;
          (!kN["canceled"] &&
            kN["selection"] !== 0x4 &&
            c4[Ip(0xa28)](
              this["initiator"],
              "side_functions",
            ),
            kN[Ip(0x1227)] === 0x4 &&
              c4["displayForm"](
                this[Ip(0x10f8)],
                "main_functions",
              ));
        }));
    }
  },
  i6 = class extends hQ {
    constructor(kM) {
      const Iq = lI;
      (super(kM),
        this[Iq(0xea8)](Iq(0x12d5)),
        this[Iq(0x16a3)]({
          "rawtext": [
            { "translate": Iq(0x5de) },
            { "text": Iq(0xa8c) },
            { "translate": Iq(0x9ab) },
            { "text": ":
" },
            { "translate": Iq(0x6d5) },
            { "text": "

" },
          ],
        }));
    }
  },
  i7 = class extends hP {
    constructor(kM, kN) {
      const Iu = lI;
      if ((super(kM), !kN)) throw new Error(Iu(0x59b));
      let kO = kN[Iu(0xb51)]();
      (this["setTitle"](
        "ui.dbe.quest.title",
      ),
        this[Iu(0x16a3)]({
          "rawtext": [
            { "translate": kN[Iu(0x415)] },
            { "text": "

" },
            { "translate": kN[Iu(0xb02)] },
            { "text": "

" },
            {
              "translate": Iu(0xbc9),
              "with": {
                "rawtext": [
                  {
                    "rawtext": kN[Iu(0xa3d)]()[Iu(0x109c)],
                  },
                ],
              },
            },
            { "text": "

" },
            {
              "translate": Iu(0xc48),
              "with": {
                "rawtext": [
                  {
                    "rawtext":
                      kN[Iu(0x17be)]()[Iu(0x109c)],
                  },
                ],
              },
            },
            { "text": "

" },
            {
              "translate":
                "ui.dbe.quest.recommendedLevel",
              "with": [String(kO)],
            },
          ],
        }),
        this["addButton"](Iu(0x191c), () =>
          c4[Iu(0xa28)](kM, Iu(0x166d)),
        ));
      let kQ = kN[Iu(0x7d9)]()[0x0],
        kR = "";
      if (kQ[Iu(0x1124)]) {
        if (!kN["isStarted"]) {
          ((kR = Iu(0xf4f)), this[Iu(0x775)](kR, () => kN[Iu(0xf73)]()));
          return;
        }
        if (!kQ[Iu(0x387)]) {
          ((kR =
            "ui.dbe.quest.startButton"),
            this[Iu(0x775)](kR, () => kQ[Iu(0x812)]()));
          return;
        }
        kQ["isRestartable"] &&
          ((kR = Iu(0x14fc)), this[Iu(0x775)](kR, () => kN[Iu(0x550)]()));
      }
    }
  },
  i8 = class extends hQ {
    constructor(kM) {
      const Iv = lI;
      super(kM);
      let kN = gk(kM),
        { quests: kO } = kN;
      (hQ["lastMenuId"][Iv(0xa01)](
        kM,
        "quest_list",
      ),
        this["setTitle"](Iv(0xcd2)));
      for (let kQ of kO[Iv(0x99c)]()) {
        let kR = {
          "rawtext": [
            {
              "translate": Iv(0xfaf),
              "with": {
                "rawtext": [
                  {
                    "translate":
                      Iv(0x1092) + kQ[Iv(0x180e)] + Iv(0x417),
                  },
                  {
                    "translate":
                      kQ["title"],
                  },
                ],
              },
            },
          ],
        };
        this[Iv(0x775)](kR, () => new i7(this[Iv(0x10f8)], kQ)[Iv(0x353)]());
      }
    }
  },
  i9 = class extends hQ {
    constructor(kM) {
      const Iw = lI;
      super(kM);
      let kN = gk(kM);
      (hQ[Iw(0x1441)]["set"](kM, Iw(0x15e7)),
        this[Iw(0xea8)](Iw(0x1255)),
        this["setBody"](this[Iw(0x1577)]()),
        kN[Iw(0x15e7)]
          [Iw(0x1891)]()
          [Iw(0xc5e)](({ canBeUpgraded: kO }) => kO)
          ["forEach"]((kO) => {
            const Ix = Iw;
            let kQ = kO[Ix(0x15b4)] >= kO[Ix(0x126a)],
              kR = {
                "rawtext": [
                  {
                    "translate": kQ
                      ? Ix(0x1d4)
                      : "ui.dbe.skills.upgradeSkillButton",
                    "with": {
                      "rawtext": [
                        {
                          "translate":
                            Ix(0x155e) + kO["id"],
                        },
                        { "text": "" + kO[Ix(0x15b4)] },
                      ],
                    },
                  },
                  ...(kQ
                    ? []
                    : [
                        { "text": " " },
                        ...(d9(
                          kO[Ix(0x777)],
                          "training_points",
                        )[Ix(0x109c)] ?? []),
                      ]),
                ],
              };
            this[Ix(0x775)](kR, () => {
              const Iy = Ix;
              let { trainingPoints: kS } = kN;
              (kO[Iy(0x15b4)] < kO[Iy(0x126a)] &&
                kS[Iy(0xf4b)](kO[Iy(0x777)]) &&
                (kO["upgradeSkill"](),
                kM[Iy(0x16c)]("ui.upgrade")),
                c4[Iy(0xa28)](kM, Iy(0x15e7)));
            });
          }));
    }
    [lI(0x1577)]() {
      const Iz = lI;
      let {
          race: kM,
          skills: kN,
          transformations: kO,
        } = gk(this["initiator"]),
        kQ = kO[Iz(0x3eb)]()[0x0],
        kR = [];
      return (
        kQ &&
          (kR[Iz(0xfef)]({
            "translate": Iz(0x1836),
            "with": {
              "rawtext": [
                {
                  "translate":
                    kM["id"] + Iz(0x172b) + kQ["id"],
                },
                { "text": "" + kQ[Iz(0xa4b)]?.[Iz(0x9a0)] },
              ],
            },
          }),
          kR[Iz(0xfef)]({ "text": "

" })),
        kN["getAllSkills"]()[Iz(0xc5e)](
          ({ canBeUpgraded: kS }) => kS,
        )[Iz(0x6e9)] &&
          kR[Iz(0xfef)]({ "translate": Iz(0x17c4) }),
        kR[Iz(0x6e9)] === 0x0 &&
          kR[Iz(0xfef)]({ "translate": Iz(0x1030) }),
        { "rawtext": kR }
      );
    }
  },
  ib = class extends hQ {
    constructor(kM) {
      const IA = lI;
      super(kM);
      let kN = gk(kM),
        { attributes: kO } = kN;
      (hQ[IA(0x1441)][IA(0xa01)](kM, IA(0xe43)),
        this["setTitle"](IA(0xe6e)),
        this[IA(0x16a3)](this[IA(0x1577)]()),
        kO["getAttributes"]()[
          "forEach"
        ]((kQ) => {
          const IB = IA;
          let { id: kR, value: kS } = kQ,
            kT = parseFloat(kO[IB(0x10f4)][IB(0xff4)](kR)[IB(0x76e)](0x2)),
            kV = kQ[IB(0xc4b)](),
            kW = {
              "rawtext": [
                { "translate": IB(0x1811) + kR },
                {
                  "text":
                    IB(0x119b) +
                    kS +
                    (kT !== 0x1 ? " x" + kT + " " : " "),
                },
                ...(d9(kV, IB(0x12ad))[IB(0x109c)] ?? []),
              ],
            };
          this[IB(0x775)](kW, () => {
            const IC = IB;
            (this[
              "tryBuyAttribute"
            ](kQ, 0x1, kV),
              c4[IC(0xa28)](kM, IC(0xe43)));
          });
        }));
    }
    ["listInfo"]() {
      const ID = lI;
      let kM = gk(this["initiator"]),
        {
          alignment: kN,
          masteries: kO,
          masterManager: kQ,
          race: kR,
          trainingMultiplier: kS,
          trainingPoints: kT,
          transformations: kV,
          zLevel: kW,
        } = kM,
        { currentTransformation: kY } = kV,
        kZ = kO[ID(0xac1)](kY["id"]),
        l0 = "" + (kS !== 0x1 ? ID(0x934) + kS : "");
      return {
        "rawtext": [
          {
            "translate": ID(0xbe7),
            "with": {
              "rawtext": [
                {
                  "text":
                    "" +
                    kW[ID(0x730)] +
                    l0 +
                    ID(0x151f) +
                    kW["currentPoints"] +
                    "/" +
                    kW[ID(0x12bb)]() +
                    "]
",
                },
                { "text": aN[ID(0x14d0)](kT[ID(0x105f)]) + "
" },
                {
                  "rawtext": [
                    { "translate": kR["id"] },
                    { "text": "
" },
                  ],
                },
                {
                  "rawtext": [
                    {
                      "translate":
                        kR["id"] + ID(0x172b) + kY["id"],
                    },
                    {
                      "text": kZ
                        ? ID(0x934) +
                          kZ[
                            "masteryMultiplier"
                          ] +
                          "
"
                        : "
",
                    },
                  ],
                },
                {
                  "rawtext": [
                    {
                      "translate":
                        ID(0xd74) + kN[ID(0xf6d)](),
                    },
                    { "text": "
" },
                  ],
                },
                {
                  "rawtext": [
                    {
                      "translate":
                        kQ[
                          "getMasterLocalizationKey"
                        ](),
                    },
                    { "text": "

" },
                  ],
                },
              ],
            },
          },
        ],
      };
    }
    [lI(0x3d6)](kM, kN, kO) {
      const IE = lI;
      if (kM[IE(0x168a)] + kN >= kM[IE(0x1e3)]) return;
      let { trainingPoints: kQ } = gk(this[IE(0x10f8)]);
      kQ[IE(0xf4b)](kO) &&
        (kM["addValue"](kN),
        this["applyBuyEffects"]());
    }
    [lI(0x66b)]() {
      const IF = lI;
      (aM[IF(0xaba)](this[IF(0x10f8)], 0.3, 0.5),
        this[IF(0x10f8)][IF(0x16c)](
          "ui.upgrade",
        ));
    }
  };
import { CONFIG as ic } from "./config/config.js";
var ig = class extends hQ {
    constructor(kM) {
      const IG = lI;
      (super(kM),
        hQ[IG(0x1441)]["set"](kM, "training"),
        this[IG(0xea8)](IG(0x1341)));
      let { concentrationTraining: kN } = gk(kM),
        { isTraining: kO } = kN;
      (kN[IG(0x146d)](),
        kO ||
          this["addButton"](
            "ui.dbe.training.shadowDummyButton",
            () => this[IG(0xeda)](),
          ),
        (kO || kN[IG(0x144a)] > 0x0) &&
          this[IG(0x775)](
            kO
              ? "ui.dbe.training.stopConcentrationButton"
              : IG(0x3ab),
            () => {
              kO
                ? kN["stopTraining"]()
                : kN["startTraining"]();
            },
          ));
    }
    [lI(0xeda)]() {
      const IH = lI;
      let kM = gk(this[IH(0x10f8)]),
        kN = kM["cooldowns"][IH(0x27a)](
          "shadow_dummy",
        );
      if (!kN || kN[IH(0x922)]()) {
        if (
          !b5[IH(0x8f3)](
            this[IH(0x10f8)]["dimension"],
            this["initiator"][IH(0x430)],
          )
        ) {
          this[IH(0x10f8)]["sendMessage"]({
            "translate":
              "message.summon.obstructedArea",
          });
          return;
        }
        (kM["cooldowns"][IH(0x1602)](
          "shadow_dummy",
          ic[IH(0xc86)],
        ),
          kM[
            "spawnShadowDummy"
          ]());
      } else {
        let kO = aL[IH(0x743)](kN[IH(0x287)]());
        this[IH(0x10f8)]["sendMessage"]({
          "translate": IH(0x420),
          "with": { "rawtext": [{ ...kO }] },
        });
      }
    }
  },
  ih = class extends hP {
    constructor(kM) {
      const II = lI;
      (super(kM),
        this[II(0xea8)](II(0xe51)),
        this[II(0x16a3)](this[II(0x1611)]()),
        this[II(0x1389)]((kN) => {
          const IJ = II;
          kN[IJ(0x331)] ||
            (this[IJ(0x308)](),
            c4[IJ(0xa28)](
              this[IJ(0x10f8)],
              "select_hair",
            ));
        }));
    }
    [lI(0xb7b)]() {
      const IK = lI;
      let { playerCustomization: kM } = gk(
          this["initiator"],
        ),
        kN = Object[IK(0x4f0)](kM[IK(0xd2a)][IK(0x7a3)] || {})[
          "some"
        ](({ barberEditable: kO }) => kO);
      return (kN || this[IK(0x6e6)](), kN);
    }
    [lI(0x1611)]() {
      const IL = lI;
      let { playerCustomization: kM } = gk(this[IL(0x10f8)]),
        { activeCustomizations: kN, gender: kO } = kM,
        kQ = [];
      for (let kR in kN[IL(0x7a3)]) {
        let kS = kM[IL(0x513)](kR);
        if (
          !kS?.[IL(0xa47)] ||
          (kS[IL(0xa26)] && !kS[IL(0xa26)][IL(0x608)](kO)) ||
          (kS[IL(0x180e)] === IL(0x1327)
            ? kS["optionCount"]
            : kS[IL(0x103d)][IL(0x6e9)]) <= 0x1
        )
          continue;
        kQ[IL(0xfef)](
          { "translate": IL(0x5aa) + kR },
          { "text": "
" },
        );
        let kT = kM[IL(0x1701)](kR);
        (this[IL(0x775)](" ", () => kM[IL(0x1547)](kR, kT - 0x1)),
          this[IL(0x775)](" ", () => kM[IL(0x1547)](kR, kT + 0x1)));
      }
      return kQ[IL(0x6e9)] ? { "rawtext": kQ } : "";
    }
    [lI(0x308)]() {
      const IM = lI;
      this[IM(0x10f8)]["playSound"](IM(0x1080));
    }
    [lI(0x6e6)]() {
      const IN = lI;
      this[IN(0x10f8)][IN(0xd77)]({
        "translate": IN(0xa94),
      });
    }
  };
function ij() {
  const IO = lI;
  (c4[IO(0x1746)](
    "alignment_question",
    i0,
  ),
    c4[
      "registerActionForm"
    ](IO(0x535), i2),
    c4[
      "registerActionForm"
    ](IO(0x177), i4),
    c4[IO(0x1746)](IO(0x231), i6),
    c4[IO(0x1746)]("quest", i7),
    c4[IO(0x1746)]("quest_list", i8),
    c4[IO(0x1746)](IO(0x1867), ih),
    c4[IO(0x1746)]("select_race", i1),
    c4[IO(0x1746)](IO(0x8de), i5),
    c4[IO(0x1746)]("skills", i9),
    c4[IO(0x1746)]("statistics", ib),
    c4[IO(0x1746)]("training", ig),
    c4[
      "registerActionForm"
    ](IO(0x3a6), hZ));
}
ij();
import { system as ik } from "@minecraft/server";
import { GameMode as im } from "@minecraft/server";
var ip = {
    "dbe:kame_house_sign": 0xc,
  },
  iq = class {
    constructor() {
      const IP = lI;
      this[IP(0x2f1)] = this[IP(0x2f1)][IP(0x12ab)](this);
    }
    [lI(0x2f1)]({ block: kM, player: kN }) {
      const IQ = lI;
      if (
        kN &&
        kN["getGameMode"]() ===
          im["Creative"]
      ) {
        let kO =
          Number(
            kM[IQ(0x422)]["getState"](
              "dbe:part",
            ),
          ) + 0x1;
        kM[IQ(0x1689)](
          kM[IQ(0x422)][IQ(0x617)](IQ(0x1000), kO % (ip[kM[IQ(0x1350)]] + 0x1)),
        );
      }
    }
  };
import {
  BlockPermutation as iu,
  GameMode as iv,
  system as iw,
  world as ix,
} from "@minecraft/server";
var iy = class {
  constructor() {
    const IR = lI;
    ((this[IR(0x15b5)] =
      this[
        "beforeOnPlayerPlace"
      ][IR(0x12ab)](this)),
      (this["onTick"] = this[IR(0x12e5)][IR(0x12ab)](this)),
      (this[
        "onPlayerInteract"
      ] = this[IR(0x2f1)][IR(0x12ab)](this)));
  }
  [lI(0x15b5)](kM) {
    const IS = lI;
    let kN = gE[IS(0x1637)](
      kM[
        "permutationToPlace"
      ][IS(0x180e)]["id"],
    );
    kM[IS(0x5e2)] = kM[IS(0x5e2)][IS(0x617)](
      "dbe:is_petrified",
      kN?.[IS(0xf8a)] ?? !0x0,
    );
  }
  [lI(0x12e5)]({ block: kM, dimension: kN }) {
    const IT = lI;
    let kO = gE[IT(0x1637)](kM[IT(0x1350)]);
    if (!kO) return;
    let { permutation: kQ, typeId: kR } = kM,
      kS = kM[IT(0x638)](),
      kT = kQ[IT(0x188d)](),
      kV = kT[IT(0x1719)],
      kW = kO[IT(0x18b7)] - 0x1;
    if (kV !== void 0x0) {
      if (kV !== kO[IT(0xf8a)]) {
        ((kT[IT(0x1719)] = kO[IT(0xf8a)]),
          kM[IT(0x1689)](iu[IT(0x8cd)](kM[IT(0x1350)], kT)));
        return;
      }
      if (!kV && iw[IT(0x1493)] % 0x14 === 0x0) {
        let kY = aE[
            "getNearbyBlocks"
          ](kR, kN, kS, 0x1),
          kZ = kY[IT(0xef4)](
            (l1) => +(l1[IT(0x422)][IT(0x8f6)](IT(0x1005)) === kW),
          ),
          l0 = Math[IT(0x1f5)](kW, kY[IT(0x6e9)] - 0x1);
        ((kT[IT(0x1005)] = l0),
          (kT[IT(0x1252)] = kZ),
          kM[IT(0x1689)](iu[IT(0x8cd)](kM[IT(0x1350)], kT)),
          l0 === kW &&
            iw[IT(0xbc4)](() => {
              const IU = IT;
              (kN[IU(0xf02)](IU(0x982), kS),
                kN[IU(0x16c)](
                  "block.dragon_ball.glowing",
                  kS,
                ));
            }));
      }
    }
  }
  [lI(0x2f1)]({ block: kM, dimension: kN, player: kO }) {
    const IV = lI;
    let kQ = gE[IV(0x1637)](kM[IV(0x1350)]);
    if (!kQ || kQ[IV(0xf8a)]) return;
    let kR = kM[IV(0x638)](),
      kS = aE[IV(0x165d)](kM[IV(0x1350)], kN, kR, 0x1)[IV(0xf71)](
        0x0,
        kQ[IV(0x18b7)],
      );
    if (kS[IV(0x6e9)] === kQ[IV(0x18b7)]) {
      h9[
        "spawnShenronFromDragonBall"
      ](kQ, kN, kR);
      for (let kT of kS) kT[IV(0x117b)](IV(0x58e));
      kO?.[IV(0x5c7)]() !== iv["Creative"] &&
        kQ["petrify"]();
    } else {
      if (kM[IV(0x532)]()) {
        let kV = ix[IV(0x1917)]()[IV(0x1107)](kM);
        if ((kM["setType"](IV(0x58e)), kV)) {
          for (let kW of kV) kN[IV(0xb14)](kW, kM[IV(0x638)]());
        }
      }
    }
  }
};
import { CONFIG as iz } from "./config/config.js";
import {
  EquipmentSlot as iA,
  ItemStack as iB,
  system as iC,
} from "@minecraft/server";
import { ActionFormData as iD } from "@minecraft/server-ui";
function a() {
  const Mz = [
    "getBehavior",
    "WarpedSlab",
    "JungleHills",
    "compatibility",
    "minecraft:iron_ingot",
    "minecraft:leather_chestplate",
    "getCooldownTicksRemaining",
    "minecraft:chiseled_quartz_block",
    "minecraft:bed",
    "SpruceDoor",
    "MangroveDoubleSlab",
    "minecraft:jungle_boat",
    "Element87",
    "WoodenShovel",
    "createFusionName",
    "Campfire",
    "Leather",
    "dbe:entities",
    "minecraft:tinted_glass",
    "minecraft:soulsand_valley",
    "Element82",
    "getRewardMessage",
    "minecraft:green_harness",
    "minecraft:purpur_stairs",
    "Element28",
    "minecraft:nautilus",
    "amount",
    "SmoothQuartz",
    "Element42",
    "saveAttributes",
    "startTime",
    "CutRedSandstoneSlab",
    "common",
    "minecraft:explorer_pottery_sherd",
    "questsData",
    "PolishedGranite",
    "Sugar",
    "UnlitRedstoneTorch",
    "isAvailable",
    "minecraft:dolphin",
    "minecraft:blackstone",
    "WarpedFence",
    "Witch",
    "WaxedExposedCopper",
    "PaleOakButton",
    "GoldenShovel",
    "UnpoweredComparator",
    "type",
    "partnerPlayer",
    "constitution",
    "attribute.",
    "playerBlockedPermissions",
    "colorPriority",
    "JungleStairs",
    "minecraft:green_stained_glass_pane",
    "minecraft:gold_ore",
    "minecraft:lit_deepslate_redstone_ore",
    "ownerId",
    "minecraft:sticky_piston_arm_collision",
    "StrippedDarkOakWood",
    "minecraft:wooden_pickaxe",
    "minecraft:warped_slab",
    "BirchPlanks",
    "getQuests",
    "minecraft:cold_taiga_mutated",
    "music.game.quest_completed",
    "minecraft:flowering_azalea",
    "DeepslateTileWall",
    "WitherSkeletonSpawnEgg",
    "minecraft:pale_oak_trapdoor",
    "minecraft:host_armor_trim_smithing_template",
    "minecraft:chiseled_deepslate",
    "minecraft:blackstone_stairs",
    "LightGrayCandle",
    "BirchSlab",
    "applyDamageToEntity",
    "applyPowerFruitEffect",
    "getQuestDataById",
    "Element98",
    "isAprilFools",
    "attributeManager",
    "VexSpawnEgg",
    "OxidizedChiseledCopper",
    "combat.small_hit",
    "LongWaterBreathing",
    "minecraft:birch_fence",
    "SoulSand",
    "ui.dbe.skills.nextTransformation",
    "minecraft:spruce_hanging_sign",
    "CrimsonHangingSign",
    "solariscore:crop",
    "WhiteStainedGlass",
    "minecraft:red_candle",
    "minecraft:weakness",
    "minecraft:mossy_stone_bricks",
    "transformationId",
    "attributes",
    "entityHurt",
    "SpruceLeaves",
    "getData",
    "BlackDye",
    "Apple",
    "PinkConcretePowder",
    "wishesMap",
    "minecraft:diorite_stairs",
    "common.spark",
    "BreezeSpawnEgg",
    "barValue",
    "minecraft:phantom_membrane",
    "Element51",
    "minecraft:sculk_sensor",
    "Air",
    "has",
    "MelonBlock",
    "INITIAL_LEVEL",
    "RedstoneWire",
    "minecraft:light_blue_bundle",
    "minecraft:vex_spawn_egg",
    "BlueGlazedTerracotta",
    "minecraft:string",
    "snake_path_end",
    "minecraft:boat",
    "WaxedOxidizedCopperDoor",
    "applyComboIn",
    "WoodenSword",
    "BrewingStand",
    "minecraft:agent",
    "OxidizedCopperDoor",
    "kiDrainTrigger",
    "PistonArmCollision",
    "minecraft:blue_carpet",
    "minecraft:sculk_vein",
    "minecraft:paper",
    "checkPotaraConditions",
    "WaxedDoubleCutCopperSlab",
    "entityRegionCache",
    "select_hair",
    "minecraft:creaking_heart",
    "teleportToEntity",
    "registerQuestData",
    "map",
    "minecraft:phantom_spawn_egg",
    "ChainCommandBlock",
    "autoComplete",
    "getSeededRandomItems",
    "OrangeShulkerBox",
    "raceData",
    "Donkey",
    "JungleSapling",
    "OakShelf",
    "AnglerPotterySherd",
    "LongSlowFalling",
    "BambooMosaicStairs",
    "DarkOakFence",
    "minecraft:pink_candle",
    "Forest",
    "animation.player.metamoran_dance_right",
    "minecraft:rail",
    "minecraft:oxidized_chiseled_copper",
    "transformation_unlocked",
    "minecraft:brown_candle_cake",
    "minecraft:dead_horn_coral_wall_fan",
    "FireCoral",
    "minecraft:polished_blackstone_wall",
    "minecraft:crimson_forest",
    "Shield",
    "minecraft:bat",
    "minecraft:silk_touch",
    "tryBreakGuard",
    "startIncrease",
    "masteryId",
    "Power",
    "LightGrayStainedGlass",
    "MangroveSlab",
    "getAllStates",
    "Falha ao conceder recompensa:",
    "_isGuarding",
    "Pig",
    "getAllSkills",
    "Consume",
    "OakBoat",
    "isKnockedOut",
    "minecraft:bee",
    "ChiseledQuartzBlock",
    "Element110",
    "auraProperties",
    "minecraft:mangrove_planks",
    "validateAndUnlockAllMissions",
    "WaxedOxidizedCopperChest",
    "getCurrentKiColor",
    "LightBlock14",
    "minecraft:waxed_exposed_chiseled_copper",
    "getAvailableTransformations",
    "ResinBrickDoubleSlab",
    "lockMode",
    "getAttributes",
    "getDBEEntityDataByTypeId",
    "targetSize",
    "knockout",
    "message.senzuBeanDaily.error",
    "tryRemoveBlock",
    "PetrifiedOakDoubleSlab",
    "minecraft:parched_spawn_egg",
    "minecraft:dark_oak_pressure_plate",
    "SilverGlazedTerracotta",
    "permissionCategories",
    "FollowOrbit",
    "StonyPeaks",
    "minecraft:hard_black_stained_glass",
    "Taiga",
    "minecraft:element_102",
    "minecraft:nautilus_spawn_egg",
    "minecraft:chiseled_sandstone",
    "getDefaultColor",
    "handleOozaruSound",
    "minecraft:waxed_weathered_chiseled_copper",
    "requiredBalls",
    "questsInfo",
    "minecraft:conduit_power",
    "StrippedBirchWood",
    "minecraft:azure_bluet",
    "MelonSeeds",
    "facing_direction",
    "addItem",
    "Allow",
    "Creative",
    "GlowstoneDust",
    "LightBlock8",
    "concentrationBar",
    "StrippedJungleLog",
    "CherryShelf",
    "FriendPotterySherd",
    "ExplorerPotterySherd",
    "Reeds",
    "state",
    "getCatalogForNpc",
    "BirchChestBoat",
    "Magma",
    "DeadHornCoralWallFan",
    "minecraft:bamboo_fence_gate",
    "CyanCandleCake",
    "Blindness",
    "expirationDate",
    "Vex",
    "Vindicator",
    "getDefinedTasks",
    "now",
    "Portal",
    "minecraft:soul_torch",
    "LightGrayConcretePowder",
    "minecraft:waxed_exposed_cut_copper_stairs",
    "minecraft:mangrove_pressure_plate",
    "minecraft:white_terracotta",
    "minecraft:element_83",
    "minecraft:egg",
    "minecraft:blue_bundle",
    "getRemainingTicks",
    "addValue",
    "minecraft:enderman",
    "onApply",
    "IronBars",
    "dbe:ultra_instinct",
    "minecraft:birch_standing_sign",
    "minecraft:tall_grass",
    "LitFurnace",
    "minecraft:bamboo_standing_sign",
    "minecraft:spider_eye",
    "BubbleColumn",
    "Element88",
    "minecraft:crimson_trapdoor",
    "minecraft:light_block_8",
    "inputInfo",
    "change_race",
    "applyBucketMedicalLiquidEffect",
    "seu c\u00f3digo",
    "minecraft:green_carpet",
    "Zombie",
    "entityExplosion",
    "price",
    "minecraft:warped_fence_gate",
    "minecraft:taiga_hills",
    "minecraft:prismarine",
    "minecraft:netherite_upgrade_smithing_template",
    "Cat",
    "minecraft:stone_brick_double_slab",
    "canMoveWhileFiring",
    "minecraft:melon_slice",
    "itemStack",
    "minecraft:deep_dark",
    "isPlayer",
    "minecraft:stripped_cherry_log",
    "minecraft:exposed_cut_copper_slab",
    "minecraft:bubble_coral_block",
    "getEquippedSkills",
    "minecraft:monument",
    "giveItems",
    "setEquipment",
    "ui.dbe.npcKamiSamaMain.goodText",
    "minecraft:waxed_weathered_cut_copper_slab",
    "minecraft:wooden_sword",
    "MagentaConcrete",
    "SporeBlossom",
    "minecraft:waxed_oxidized_copper_grate",
    "minecraft:birch_forest_hills_mutated",
    "generateLootFromBlockPermutation",
    "Jump",
    "dbe:gender",
    "minecraft:warped_planks",
    "minecraft:mega_taiga",
    "Element6",
    "loose",
    "resetMultiplier",
    "getLootTableManager",
    "barId",
    "getChunkId",
    "Mooshroom",
    "PolishedTuffWall",
    "ui.dbe.backButton",
    "lastEntityDimension",
    "minecraft:luck_of_the_sea",
    "minecraft:cherry_sapling",
    "lastStrafeDirection",
    "common.power_down",
    "minecraft:sandstone",
    "alignment_question",
    "Frog",
    "toLowerCase",
    "Weakness",
    "dbe:dirtstone_grass",
    "WeatheredCopperLantern",
    "minecraft:gold_nugget",
    "SkeletonSkull",
    "_frame",
    "minecraft:redwood_taiga_hills_mutated",
    "MediumAmethystBud",
    "BreezeWindChargeProjectile",
    "GreenTerracotta",
    "BlueBundle",
    "minecraft:ravager",
    "minecraft:pink_stained_glass",
    "Gravel",
    "minecraft:waxed_oxidized_double_cut_copper_slab",
    "updateOrbs",
    "autoStart",
    "minecraft:lightning_bolt",
    "Element114",
    "dbe:switch_to_ranged",
    "ShaperArmorTrimSmithingTemplate",
    "maxWishes",
    "player",
    "MilkBucket",
    "minecraft:empty_map",
    "GrayShulkerBox",
    "minecraft:birch_shelf",
    "SlimeBall",
    "dragonBallManager",
    "CopperIngot",
    "onComplete",
    "entityAttack",
    "RedNetherBrickWall",
    "tupleToRgb",
    "playSound",
    "minecraft:oxidized_double_cut_copper_slab",
    "minecraft:crop_growth_emitter",
    "Cobblestone",
    "CopperShovel",
    "spawnChance",
    "minecraft:cactus",
    "minecraft:pink_glazed_terracotta",
    "side",
    "OxidizedCopperChest",
    "PurpleTerracotta",
    "main_functions",
    "minecraft:target",
    "ChiseledCopper",
    "Furnace",
    "transitionBattlePower",
    "Torchflower",
    "LightningBolt",
    "minecraft:jungle_hanging_sign",
    "isBase",
    "minecraft:green_wool",
    "minecraft:channeling",
    "selectNextSlot",
    "isFood",
    "AcaciaDoubleSlab",
    "getRewards",
    "Book",
    "cooldownDuration",
    "minecraft:light_block_15",
    "dbe:setrace",
    "Define atributos (for\u00e7a, destreza, etc.).",
    "TropicalFish",
    "minecraft:sandstone_stairs",
    "minecraft:glow_squid_spawn_egg",
    "resetHudElementsVisibility",
    "masters",
    "minecraft:long_mundane",
    "minecraft:danger_pottery_sherd",
    "TadpoleBucket",
    "ColoredTorchPurple",
    "minecraft:allow",
    "minecraft:yellow_concrete",
    "quest.objective.defeat_enemy",
    "minecraft:standing_banner",
    "skill.ultra_instinct",
    "minecraft:elytra",
    "currentTier",
    "slots",
    "teleportOnStart",
    "minecraft:purpur_double_slab",
    "minecraft:bamboo_door",
    "minecraft:resin_brick_stairs",
    "minecraft:waxed_copper_golem_statue",
    "minecraft:jukebox",
    "minecraft:kelp",
    "WaxedOxidizedCopper",
    "minecraft:birch_sapling",
    "minecraft:warped_stem",
    "minecraft:diamond_leggings",
    "StoneAxe",
    "Banner",
    "minecraft:chiseled_stone_bricks",
    "deleteQuest",
    "flatMap",
    "minecraft:free",
    "minecraft:crimson_hyphae",
    "common.whoosh",
    "sourceId",
    "Element95",
    "minecraft:goat_spawn_egg",
    "minecraft:blue_shulker_box",
    "RawCopper",
    "getSelectTransformationButtonConfig",
    "music.game.lookout_theme",
    "minecraft:dark_oak_slab",
    "minecraft:oxidized_cut_copper",
    "WaxedWeatheredChiseledCopper",
    "minecraft:inventory",
    "AcaciaPressurePlate",
    "titlesMap",
    "minecraft:crimson_stem",
    "flyMode",
    "minecraft:stripped_birch_log",
    "Brick",
    "minecraft:wind_charge_projectile",
    "quest.reward.friendship_points",
    "tail_regeneration",
    "minecraft:mossy_cobblestone",
    "minecraft:warped_fence",
    "Element40",
    "SpruceFence",
    "dbe:beam_gap",
    "minecraft:copper_axe",
    "MaterialReducer",
    "Shipwreck",
    "minecraft:fire_aspect",
    "LightBlock15",
    "loadMasters",
    "rapidMovementCooldown",
    "minecraft:magenta_harness",
    "spawnLocation",
    "DrownedSpawnEgg",
    "minecraft:red_stained_glass_pane",
    "updateEntityRegions",
    "ui.dbe.skills.maximizedSkillButton",
    "minecraft:cobbled_deepslate_stairs",
    "Survival",
    "minecraft:hanging_roots",
    "Sandstone",
    "
- ",
    "minecraft:resin_clump",
    "minecraft:skeleton_horse_spawn_egg",
    "TuffSlab",
    "JumpBoost",
    "handleSpeed",
    "BlastFurnace",
    "TuffBricks",
    "Speed",
    "Tadpole",
    "maxValue",
    "ui.dbe.npcEnmaDaiohMain.goodText",
    "getAllDialogues",
    "dbe:switch_to_walk",
    "applyAreaDamage",
    "_movement",
    "minecraft:sculk_shrieker",
    "region",
    "Absorption",
    "HangingRoots",
    "minecraft:waxed_oxidized_copper_golem_statue",
    "DeepslateIronOre",
    "minecraft:mesa",
    "StoneSpear",
    "minecraft:bubble_coral_fan",
    "minecraft:light_block_10",
    "MegaTaigaHills",
    "Enum",
    "min",
    "minecraft:dark_oak_leaves",
    "setCurrent",
    "teaching",
    "GreenCandleCake",
    "dbe:attribute",
    "Deepslate",
    "minecraft:waxed_exposed_copper_door",
    "PinkShulkerBox",
    "minecraft:netherite_horse_armor",
    "PillagerOutpost",
    "BambooDoubleSlab",
    "minecraft:blue_stained_glass",
    "JungleWallSign",
    "minecraft:invisibility",
    "biomeLocation",
    "minecraft:donkey",
    "minecraft:black_terracotta",
    "getTrainingWeight",
    "dbe:ki_attack_color_0",
    "minecraft:cherry_wood",
    "YellowGlazedTerracotta",
    "minecraft:raw_gold_block",
    "minecraft:brewing_stand",
    "DeepslateDiamondOre",
    "saveProperties",
    "hair",
    "minecraft:acacia_shelf",
    "Bee",
    "minecraft:birch_hanging_sign",
    "ki_sense",
    "N\u00famero de jogadores ",
    "applyTransformation",
    "entityHitEntity",
    "minecraft:blue_glazed_terracotta",
    "minecraft:torchflower",
    "minecraft:powder_snow_bucket",
    "RedstoneBlock",
    "removeOnDeath",
    "minecraft:weathered_copper_chest",
    "questsMap",
    "WallSign",
    "applyRacialModifiers",
    "Element10",
    "minecraft:hunger",
    "BambooPlanks",
    "minecraft:equippable",
    "minecraft:melon_seeds",
    "DragonEgg",
    "DarkOakLog",
    "AndesiteSlab",
    "minecraft:cherry_chest_boat",
    " RollDiff: ",
    "tailCurled",
    "Conduit",
    "Pumpkin",
    "addProgress",
    "WaxedExposedCopperBulb",
    "snake_path_2",
    "runInterval",
    "news",
    "GrayConcretePowder",
    "minecraft:acacia_pressure_plate",
    "minecraft:light_blue_candle",
    "minecraft:birch_trapdoor",
    "minecraft:diamond_helmet",
    "minecraft:firework_rocket",
    "baseScale",
    "StructureBlock",
    "minecraft:stripped_dark_oak_wood",
    "statusIndicator",
    "minecraft:endermite_spawn_egg",
    "minecraft:brown_shulker_box",
    "FlowerForest",
    "minecraft:acacia_slab",
    "ExtremeHillsMutated",
    "PolishedTuff",
    "items",
    "DeadBrainCoralBlock",
    "minecraft:dead_horn_coral",
    "common.dodge",
    "Nautilus",
    "AxolotlBucket",
    "minecraft:lapis_ore",
    "setCamera",
    "minecraft:prismarine_brick_slab",
    "Skill '",
    "minecraft:beetroot_soup",
    "inanimate",
    "addIcon",
    "isArray",
    "minecraft:jungle_chest_boat",
    "onRedstoneUpdate",
    "minecraft:granite_slab",
    "setEnabledBlockComponents",
    "CopperChest",
    "minecraft:zombie_villager",
    "LimeCarpet",
    "minecraft:waxed_oxidized_copper_bulb",
    "getAllQuestData",
    "minecraft:sheep",
    "calculateRotation",
    "minecraft:waxed_oxidized_copper_chain",
    "fillBlocks",
    "CutCopper",
    "friendlyDamage",
    "mob.shenron.flying",
    "getModifiedSkillDamage",
    "WarpedButton",
    "status_slot_",
    "
PitchDiff: ",
    "minecraft:lead",
    "Meadow",
    "minecraft:redstone_torch",
    "Fireball",
    "minecraft:deepslate_tile_double_slab",
    "minecraft:happy_ghast",
    "minecraft:red_dye",
    "dbe_join_other_world",
    "VindicatorSpawnEgg",
    "blockInputPermission",
    "transformationData",
    "minecraft:pumpkin_stem",
    "tierIndex",
    "minecraft:strong_healing",
    "
 - ",
    "density",
    "handleJump",
    "removePercentage",
    "jumpCount",
    "setAttributes",
    "FixedBoom",
    "minecraft:vex_armor_trim_smithing_template",
    "getCooldown",
    "Element43",
    "minecraft:deepslate_tiles",
    "FeatherFalling",
    "PrismarineBrickDoubleSlab",
    "Impaling",
    "minecraft:magma_cream",
    "' n\u00e3o foi definida ou \u00e9 invalida.",
    "DeadFireCoralWallFan",
    "addArea",
    "minecraft:fence_gate",
    "SpruceChestBoat",
    "applyTeleportEffects",
    "getRemainingTime",
    "minecraft:blaze",
    "LightBlueConcretePowder",
    "minecraft:mojang_banner_pattern",
    "male",
    "minecraft:exposed_copper_chain",
    "kiAttackProperties",
    "minecraft:deepslate_diamond_ore",
    "setAlignment",
    "entity.",
    "minecraft:waxed_oxidized_copper_lantern",
    "BasaltDeltas",
    "minecraft:eye_armor_trim_smithing_template",
    "minecraft:netherite_boots",
    "item.senzu_bean.use",
    "PolishedGraniteDoubleSlab",
    "minecraft:copper_shovel",
    "minecraft:spyglass",
    "PolishedAndesite",
    "ActivatorRail",
    "minecraft:element_94",
    "registerCustomComponent",
    "common.bukujyutsu_up",
    "GoldIngot",
    "minecraft:yellow_dye",
    "minecraft:tropicalfish",
    "ExposedLightningRod",
    "CopperAxe",
    "minecraft:grass_path",
    "minecraft:oxidized_copper_door",
    "minecraft:dark_oak_hanging_sign",
    "minecraft:orange_tulip",
    "setDynamicProperty",
    "Element24",
    "Element67",
    "Element118",
    "CrimsonFence",
    "updateColorOverrides",
    "CrimsonStem",
    "minecraft:element_114",
    "Free",
    "getTypeFamilies",
    "SuspiciousGravel",
    "pow",
    "QuartzSlab",
    "minecraft:moss_carpet",
    "isRestartable",
    "minecraft:red_sandstone_stairs",
    "PolishedGraniteStairs",
    "getInProgressTasks",
    "cut_tail",
    "isAndroid",
    "minecraft:trail_ruins",
    "LightBlueCandle",
    "_title",
    "minecraft:pale_oak_chest_boat",
    "minecraft:vindicator_spawn_egg",
    "ui.dbe.customization.title",
    "GoldenNautilusArmor",
    "block.false_permissions",
    "minecraft:nether_gold_ore",
    "WaxedWeatheredCopperChest",
    "minecraft:lectern",
    "GreenCandle",
    "minecraft:lime_shulker_box",
    "DragonFireball",
    "minecraft:polished_blackstone_bricks",
    "wishes_made",
    ".objective_",
    "minecraft:deepslate_tile_slab",
    "\u00a7r\u00a77",
    "ElderGuardianSpawnEgg",
    "MossCarpet",
    "Piercing",
    "minecraft:rabbit",
    "minecraft:element_68",
    "DiamondLeggings",
    "JunglePlanks",
    " venceu o Torneio de Artes Marciais!",
    "Bone",
    "minecraft:crimson_roots",
    "cooldowns",
    "_masterManager",
    "O valor precisa ser um n\u00famero.",
    "minecraft:piglin_spawn_egg",
    "minecraft:nether_sprouts",
    "minecraft:zombie_pigman_spawn_egg",
    "minecraft:acacia_sign",
    "minecraft:barrier",
    "IronHelmet",
    "minecraft:hard_purple_stained_glass",
    "minecraft:music_disc_wait",
    "WeatheredCopper",
    "LightBlock0",
    "patron",
    "runIds",
    "GraniteStairs",
    "dbe:color_2_g",
    "dbe:flying_nimbus",
    "PolishedBlackstoneDoubleSlab",
    "minecraft:xp_bottle",
    "taskData",
    "minecraft:end_crystal",
    "TintedGlass",
    "Element71",
    "dbe:korin",
    "onPlayerInteract",
    "get",
    "addModifiedPoints",
    "hasAttributesDefined",
    "minecraft:cherry_boat",
    "fusion_scene",
    "minecraft:third_person",
    "minecraft:brick",
    "RedCarpet",
    "Squid",
    "minecraft:stripped_cherry_wood",
    "minecraft:lime_candle",
    "minecraft:mossy_cobblestone_slab",
    "WaxedOxidizedCutCopperStairs",
    "minecraft:cracked_deepslate_tiles",
    "wishData",
    "minecraft:long_regeneration",
    "entitySpawn",
    "Nausea",
    "DarkOakPlanks",
    "FireCoralFan",
    "LightGrayCandleCake",
    "minecraft:command_block",
    "playShearSoundEffect",
    "OakWood",
    "StrippedMangroveLog",
    "minecraft:dune_armor_trim_smithing_template",
    "Swiftness",
    "dbe:race",
    "codeId",
    "Any",
    "wish.",
    "rewards",
    "skillId",
    "RedSandstoneWall",
    "dbeEntity",
    "minecraft:smooth_quartz_stairs",
    "minecraft:lapis_block",
    "Kelp",
    "minecraft:granite",
    "CoalBlock",
    "BastionRemnant",
    "ui.dbe.npcKamiSamaCutTail.text",
    "minecraft:stripped_spruce_log",
    "LightBlock11",
    "EndStoneBrickWall",
    "minecraft:cooked_salmon",
    "chunkXZ",
    "ui.dbe.shop.title",
    "WaxedExposedLightningRod",
    "LingeringPotion",
    "minecraft:warped_standing_sign",
    "minecraft:light_blue_stained_glass",
    "strafePressed",
    "PufferfishBucket",
    "StoneBeach",
    "minecraft:cherry_fence",
    "minecraft:element_44",
    "tags",
    "MIN_SAFE_INTEGER",
    "minecraft:element_116",
    "setColor",
    "PaleOakSign",
    "defaultValue",
    "canceled",
    "npcCatalogConfig",
    "FlowingWater",
    "minecraft:anvil",
    "Charcoal",
    "worldMartialArtsTournamentLoaded",
    "SpruceBoat",
    "LimeStainedGlassPane",
    "vehicle",
    "SunflowerPlains",
    "stamina",
    "objective",
    "Allium",
    "RottenFlesh",
    "minecraft:small_fireball",
    "ChiseledResinBricks",
    "tryTeleport",
    "minecraft:waxed_exposed_cut_copper_slab",
    "Density",
    "ui.dbe.npcKorinMain.fishText",
    "Lunge",
    "minecraft:glow_frame",
    "minecraft:jungle_slab",
    "ui.dbe.npcKorinMain.flyingNimbusButton",
    "minecraft:bundle",
    "minecraft:element_37",
    "spawnShadowDummy",
    "WhiteCandle",
    "dbe:functions",
    "minecraft:camel_spawn_egg",
    "CopperHoe",
    "gravity",
    "ExtremeHills",
    "FlowingLava",
    "display",
    "minecraft:cracked_deepslate_bricks",
    "ArmorStand",
    "quest",
    "SkullPotterySherd",
    "Wolf",
    "dbe:gravity_machine",
    "distance",
    "minecraft:howl_pottery_sherd",
    "getTasks",
    "backLeft",
    "minecraft:acacia_button",
    "MusicDiscBlocks",
    "entity_enter_region",
    "isHover",
    "Chorusfruit",
    "pitchDiff",
    "WaxedCopperBars",
    "_concentrationTraining",
    "minecraft:prismarine_bricks",
    "claimed_items",
    "BambooRaft",
    "minecraft:copper_chest",
    "setProperty",
    "WaxedOxidizedCopperBulb",
    "LightBlock9",
    "PinkCandleCake",
    "minecraft:flow_pottery_sherd",
    "minecraft:small_dripleaf_block",
    "CookedBeef",
    "minecraft:red_sandstone_slab",
    "MossyStoneBricks",
    "minecraft:acacia_wall_sign",
    "BlazeSpawnEgg",
    "inventory",
    "Element47",
    "updateStats",
    "minecraft:rabbit_stew",
    "LimeShulkerBox",
    "NameTag",
    "entityDefinitions",
    "DriedKelp",
    "RawIronBlock",
    "minecraft:light_weighted_pressure_plate",
    "saveProgress",
    "BrownWool",
    "BirchStairs",
    "minecraft:bone_meal",
    "ColoredTorchRed",
    "Abre um formul\u00e1rio para um jogador.",
    "CrimsonShelf",
    "minecraft:zombie_head",
    "isStarted",
    "PackedIce",
    "minecraft:brown_glazed_terracotta",
    "RedWool",
    "movement",
    "minecraft:tube_coral_fan",
    "StandingSign",
    "saturationModifier",
    "rapid_movement",
    "minecraft:waxed_weathered_lightning_rod",
    "WarmOcean",
    "minecraft:stripped_pale_oak_wood",
    "minecraft:wet_sponge",
    "hiddenFromSelection",
    "minecraft:diorite_slab",
    "applyKnockback",
    "selectedTransformationId",
    "LightBlock6",
    "lockRace",
    "minecraft:golden_nautilus_armor",
    "dbe:dialogue_registry",
    "mentorId",
    "BrownEgg",
    "minecraft:black_glazed_terracotta",
    "objectivesCompleted",
    "WanderingTraderSpawnEgg",
    "AcaciaButton",
    "resetProperty",
    "minecraft:acacia_fence_gate",
    "then",
    "minecraft:polished_andesite",
    "transformations",
    "Element31",
    "BambooMosaicSlab",
    "getGravityMachineId",
    "minecraft:waxed_exposed_copper_bars",
    "ui.dbe.training.concentrationButton",
    "minecraft:tripwire_hook",
    "minecraft:red_wool",
    "minecraft:purple_terracotta",
    "MusicDiscOtherside",
    "minecraft:soul_campfire",
    "minecraft:smooth_red_sandstone",
    "minecraft:spruce_planks",
    "minecraft:cyan_dye",
    "REWARD_MODIFIERS",
    "minecraft:trial_chambers",
    "colorToRgb",
    "minecraft:element_23",
    "getRelativeLocation",
    "minecraft:music_disc_creator_music_box",
    "minecraft:birch_slab",
    "BlackHarness",
    "minecraft:lukewarm_ocean",
    "minecraft:dark_oak_stairs",
    "TRAINING_WEIGHTS",
    "minecraft:waxed_copper",
    "Villager",
    "isDrifting",
    "IronChain",
    "Element3",
    "setEnabledItemComponents",
    "getEntitiesFromViewDirection",
    "MangroveTrapdoor",
    "minecraft:coal_ore",
    "ResinBlock",
    "music.game.world_martial_arts_tournament_theme",
    "minecraft:waxed_weathered_cut_copper",
    "CoastArmorTrimSmithingTemplate",
    "ui.dbe.alignmentQuestion.title",
    "minecraft:hardened_clay",
    "triggerChance",
    "Element86",
    "minecraft:emerald",
    "minecraft:stone_pickaxe",
    "minecraft:red_sand",
    "kami_sama_skills",
    "isChristmas",
    "minecraft:sponge",
    "tryBuyAttribute",
    "Element101",
    "AcaciaSapling",
    "block.gravity_machine.ambient",
    "rotateZ",
    "minecraft:beacon",
    "removeAllModifiers",
    "masterDefinitions",
    "TwistingVines",
    "button",
    "minecraft:bamboo_pressure_plate",
    "minecraft:lunge",
    "sqrt",
    "minecraft:bastion_remnant",
    "dbe:enable_movement",
    "ui.dbe.npcKamiSamaMain.neutralText",
    "minecraft:black_shulker_box",
    "minecraft:magma_cube_spawn_egg",
    "Inst\u00e2ncia de RegionManager n\u00e3o encontrada para a dimens\u00e3o fornecida.",
    "ChiseledTuff",
    "CopperSword",
    "getUnlockableLevelTransformations",
    "CherryHangingSign",
    "dbe:color_1_g",
    "npcTypeId",
    "minecraft:waxed_copper_chain",
    "deleteInstance",
    "MagentaShulkerBox",
    "minecraft:warped_pressure_plate",
    "dialog",
    "LightBlock10",
    "message.quest.error.duplicateTypeActive",
    "AcaciaFence",
    "WhiteStainedGlassPane",
    "stopQuest",
    "minecraft:blast_protection",
    "minecraft:skeleton_spawn_egg",
    "minecraft:book",
    "dbe:setcolor",
    "getSpawnPoint",
    "HardenedClay",
    "DeadTubeCoralBlock",
    "getEntities",
    "reward.friendship_points",
    "MangroveBoat",
    "_playerCustomization",
    "OrangeDye",
    "getAllWishes",
    "StrippedPaleOakWood",
    "minecraft:waxed_weathered_cut_copper_stairs",
    "DeepDark",
    "ui.dbe.npcKorinMain.goodText",
    "minecraft:blue_dye",
    "minecraft:basalt_deltas",
    "Wheat",
    "lookoutLoaded",
    "statsMap",
    "wasSprinting",
    "DeadHornCoral",
    "minecraft:levitation",
    "minecraft:polar_bear",
    "pos1",
    "calculateHeightSensors",
    "title",
    "18222291WzGfiV",
    ".single",
    "challenge",
    "JaggedPeaks",
    "applyDefaultModifiers",
    "ColdTaigaHills",
    "minecraft:allay",
    "Cauldron",
    "getDimension",
    "minecraft:spruce_shelf",
    "message.shadowDummy.cooldownWarning",
    "minecraft:flame",
    "permutation",
    "getCounterText",
    "setProgress",
    "updateBalls",
    "params",
    "DarkOakShelf",
    "minecraft:iron_horse_armor",
    "minecraft:polished_blackstone_slab",
    "quest_completed",
    "BrownCandle",
    "Farmland",
    "switchToHover",
    "minecraft:orange_terracotta",
    "WayfinderArmorTrimSmithingTemplate",
    "location",
    "BoneMeal",
    "WeatheredCopperChest",
    "Temple",
    "minecraft:structure_block",
    "addPoints",
    "minecraft:stripped_crimson_hyphae",
    "CutRedSandstoneDoubleSlab",
    "getItemAmount",
    "quest.objective.deliver_item",
    "WarpedShelf",
    "friendshipPoints",
    "clearCooldown",
    "WaxedWeatheredCopperBulb",
    "minecraft:piglin_head",
    "HostArmorTrimSmithingTemplate",
    "DragonHead",
    "minecraft:tuff_wall",
    "snake_path_3",
    "DeadTubeCoralWallFan",
    "NetheriteHoe",
    "DesertMutated",
    "BirchForestHillsMutated",
    "minecraft:blue_harness",
    "AcaciaChestBoat",
    "NetherBrick",
    "CrimsonSign",
    "MusicDiscCat",
    "Phantom",
    "minecraft:waxed_weathered_copper_grate",
    "minecraft:lit_furnace",
    "minecraft:extreme_hills_plus_trees",
    "split",
    "getEligibleWishes",
    "minecraft:copper_golem_spawn_egg",
    "minecraft:overworld",
    "skillsContainer",
    "minecraft:waxed_oxidized_copper",
    "isWearingPotara",
    "Creaking",
    "setPermissions",
    "minecraft:white_harness",
    "matchParticipants",
    "minecraft:blue_ice",
    "ReinforcedDeepslate",
    "minecraft:polished_diorite",
    "allowPvP",
    "CopperBoots",
    "minecraft:tide_armor_trim_smithing_template",
    "stats",
    "minecraft:resin_brick_slab",
    "Element9",
    "minecraft:flowing_water",
    "animation.player.transform",
    "globalRegion",
    "regen_rate",
    "clearRun",
    "UserClosed",
    "IronSpear",
    "minecraft:fermented_spider_eye",
    "kingKaiPlanetLoaded",
    "minecraft:long_water_breathing",
    "item.bone_meal.use",
    "Overworld",
    "Element16",
    "CrackedPolishedBlackstoneBricks",
    "LongFireResistance",
    "minecraft:element_86",
    "delete",
    "save",
    "main",
    "minecraft:stripped_crimson_stem",
    "minecraft:extreme_hills_plus_trees_mutated",
    "minecraft:pale_oak_door",
    "MossyCobblestoneStairs",
    "minecraft:snow_golem",
    "minecraft:mesa_bryce",
    "minecraft:blade_pottery_sherd",
    "dbe:unfused",
    "InfestedCobblestone",
    "dbe:addquest",
    "multiply",
    "BeetrootSoup",
    "IronSword",
    "sendScriptEvent",
    "find",
    "OakLeaves",
    "CrimsonSlab",
    "minecraft:fox",
    "minecraft:wooden_pressure_plate",
    "minecraft:dead_bubble_coral",
    "StrippedBirchLog",
    "minecraft:element_104",
    "CobblestoneSlab",
    "combat.xlarge_hit",
    "stopTask",
    "Bat",
    "minecraft:hard_white_stained_glass",
    "minecraft:infested_cobblestone",
    "IronIngot",
    "minecraft:cyan_bundle",
    "SmoothStoneDoubleSlab",
    "minecraft:light_block_1",
    "EnderDragonSpawnEgg",
    " / ",
    "getBallsInDimension",
    "minecraft:copper_lantern",
    "minecraft:riptide",
    "Jigsaw",
    "setParticipants",
    "minecraft:iron_chestplate",
    "GoldenChestplate",
    "minecraft:waxed_oxidized_copper_chest",
    "Husk",
    "minecraft:pale_oak_sign",
    "minecraft:weathered_copper_chain",
    "tryRegenerateHealth",
    "movement_mode",
    "minecraft:waxed_exposed_copper_lantern",
    "minecraft:element_27",
    "animation.humanoid.pop",
    "minecraft:waxed_weathered_copper_chain",
    "IronShovel",
    "transformationsMap",
    "early_access",
    "minecraft:deepslate_brick_slab",
    "sendSequence",
    "afterItemUse",
    "Resistance",
    " venceu a luta!",
    "Element63",
    "minecraft:reinforced_deepslate",
    "minecraft:cherry_standing_sign",
    "minecraft:spruce_wood",
    "from",
    "Torch",
    "ui.dbe.functions.moreButton",
    "combat.middle_hit",
    "WaxedOxidizedCutCopper",
    "backButtonDialogue",
    "PrismarineBrickSlab",
    "LlamaSpawnEgg",
    "Scaffolding",
    "good",
    "minecraft:area_effect_cloud",
    "WaxedExposedChiseledCopper",
    "Lever",
    "getQuestDataByIndex",
    "createExplosion",
    "GoldNugget",
    "minecraft:element_77",
    "check",
    "MagentaBundle",
    "minecraft:pale_moss_carpet",
    "BirchStandingSign",
    "GoldenSword",
    "minecraft:arms_up_pottery_sherd",
    "WeatheredLightningRod",
    "minecraft:stone_axe",
    "detectableByRadar",
    "minecraft:deepslate_bricks",
    "FlowerPot",
    "strength",
    "minecraft:copper_hoe",
    "BirchLog",
    "MossyCobblestoneDoubleSlab",
    "HornCoralWallFan",
    "getAvailableRaces",
    "minecraft:orange_concrete_powder",
    "WaxedWeatheredCutCopperSlab",
    "BrownTerracotta",
    "minecraft:warden",
    "minecraft:exposed_double_cut_copper_slab",
    "minecraft:dead_brain_coral",
    "_transformations",
    "minecraft:turtle_spawn_egg",
    "getAttribute",
    "ThirdPerson",
    "
BP ",
    "dbe:transform",
    "minecraft:smooth_red_sandstone_stairs",
    "minecraft:jungle_edge",
    "minecraft:darkoak_standing_sign",
    "PolishedAndesiteStairs",
    "updateBar",
    "OrangeTulip",
    "LightBlock2",
    "minecraft:spruce_boat",
    "DeepslateCopperOre",
    "BlazePowder",
    "removeModifier",
    "ZombieHead",
    "values",
    "minecraft:mansion",
    "minecraft:infested",
    "waitForChunkLoad",
    "minecraft:scrape_pottery_sherd",
    "hasSkills",
    "deliverToNpc",
    "getUltraInstinctToggleButtonConfig",
    "dbe:stop_movement",
    "Composter",
    "RedNetherBrick",
    "MangroveStandingSign",
    "minecraft:end_brick_stairs",
    "RedBundle",
    "StoneHoe",
    "SpireArmorTrimSmithingTemplate",
    "minecraft:music_disc_far",
    "OminousItemSpawner",
    "dbe:value",
    "PolishedBasalt",
    "RoseBush",
    "BlackstoneWall",
    "addCircle",
    "loadObjectives",
    "setSteering",
    "minecraft:black_bundle",
    "Element116",
    "isLoading",
    "Chest",
    "SoulLantern",
    "MASTERING",
    "DioriteStairs",
    "minecraft:light_blue_shulker_box",
    "animation.player.dodge_right_2",
    "minecraft:dead_fire_coral_block",
    "getOption",
    "LimeStainedGlass",
    "hasModifier",
    "updateTrainingWeight",
    "minecraft:green_concrete",
    "setCurrentMaster",
    "minecraft:resin_brick_double_slab",
    "BlackConcrete",
    "minecraft:copper_ore",
    "Center: ",
    "PowderSnow",
    "minecraft:nether_brick",
    "minecraft:lava",
    "DiamondShovel",
    "BadOmen",
    "minecraft:charcoal",
    "enter_region",
    "minecraft:wither_skeleton_skull",
    "minecraft:shulker_bullet",
    "minecraft:cave_spider",
    "hasMasteries",
    "EndStoneBrickDoubleSlab",
    "BlackBundle",
    "DarkOakBoat",
    "minecraft:swampland_mutated",
    "DarkOakLeaves",
    "breakGuard",
    "minecraft:element_47",
    "quests_info",
    "minecraft:cold_taiga",
    "minecraft:deep_warm_ocean",
    "getItemStack",
    "minecraft:green_terracotta",
    "DaylightDetector",
    "customization",
    "minecraft:savanna",
    "RavagerSpawnEgg",
    "minecraft:feather",
    "minecraft:lodestone_compass",
    "solariscore:open_bit",
    "NetheriteChestplate",
    "WarpedStandingSign",
    "minecraft:quartz_ore",
    "SpruceSign",
    "minecraft:tnt",
    "AreaEffectCloud",
    "minecraft:deepslate_emerald_ore",
    "CopperNautilusArmor",
    "minecraft:leather_helmet",
    "minecraft:element_61",
    "setLevel",
    "Element19",
    "WaxedExposedCopperChest",
    "minecraft:oak_double_slab",
    "CrimsonRoots",
    "Location",
    "dbe:dragon_ball",
    "BuriedTreasure",
    "skillState",
    "currentMultiplier",
    "minecraft:weaving",
    "restartInProgressObjectives",
    "minecraft:player_head",
    "minecraft:bad_omen",
    "handleWishSession",
    "Bedrock",
    "FlowArmorTrimSmithingTemplate",
    "GoldenRail",
    "isTraining",
    "ki_bar_value",
    "isEven",
    "BirchButton",
    "getAllMasters",
    "minecraft:scaffolding",
    "SmoothRedSandstone",
    "OxidizedCopperBulb",
    "PaleOakFenceGate",
    "generateShopMenu",
    "getDescription",
    "updateRegion",
    "minecraft:wither_skull_dangerous",
    "quest.reward.training_points",
    "PaleOakWood",
    "LitRedstoneOre",
    "minecraft:glow_squid",
    "itemCompleteUse",
    ".description",
    "minecraft:golden_pickaxe",
    "minecraft:quartz_bricks",
    "EntitySelector",
    "BrewerPotterySherd",
    "minecraft:element_97",
    "stopObjective",
    "LightBlueTerracotta",
    "redeem.result.",
    "minecraft:hard_glass_pane",
    "ticks",
    "RedSandstoneStairs",
    "ui.dbe.npcKamiSama.title",
    "minecraft:flow_armor_trim_smithing_template",
    "fromString",
    "MAX_SAFE_INTEGER",
    "selectRaceByIndex",
    "formatTypeId",
    "minecraft:rose_bush",
    "addQuest",
    "minecraft:chicken",
    "minecraft:pink_concrete",
    "minecraft:frozen_river",
    "minecraft:weathered_copper_trapdoor",
    "minecraft:mangrove_door",
    "HardBlackStainedGlass",
    "LongTurtleMaster",
    "dbe:is_flying",
    "minecraft:element_89",
    "upgradeSkill",
    "Integer",
    "minecraft:witch_spawn_egg",
    "minecraft:purple_concrete",
    "dbe:shadow_dummy",
    "minecraft:warped_fungus",
    "minecraft:dark_oak_fence_gate",
    "dragon_balls",
    "minecraft:air",
    "pos2",
    "BlueWool",
    "minecraft:stone_spear",
    "RedConcretePowder",
    "hasActiveQuestOfType",
    "minecraft:light_block_5",
    "BambooMosaic",
    "claimed_codes",
    "Element45",
    "minecraft:element_49",
    "3320370MOharB",
    "skillData",
    "A miss\u00e3o fornecida como par\u00e2metro \u00e9 inv\u00e1lida ou est\u00e1 ausente.",
    "minecraft:strong_strength",
    "minecraft:raw_copper_block",
    "Nightvision",
    "Cod",
    "minecraft:waxed_oxidized_cut_copper",
    "getRegisteredFormIds",
    "RabbitFoot",
    "ResinBrickStairs",
    "dbe:tail_curled",
    "normalizeSpeedValue",
    "minecraft:mangrove_fence_gate",
    "BreathOfTheNautilus",
    "Mycelium",
    "WhiteGlazedTerracotta",
    "customization.",
    "minecraft:diorite",
    "minecraft:stone_sword",
    "getDefaultKiColor",
    "minecraft:pale_oak_stairs",
    "DENSITY",
    "isAir",
    "healthPercent",
    "LightBlock4",
    "CaveSpider",
    "WaxedWeatheredCopper",
    "minecraft:polished_diorite_double_slab",
    "minecraft:polished_blackstone_double_slab",
    "Smite",
    "minecraft:suspicious_gravel",
    "FireCharge",
    "minecraft:orange_dye",
    "isGenerating",
    "add",
    "minecraft:stone_button",
    "Repeater",
    "sign",
    "minecraft:oozing",
    "getViewDirection",
    "claimOrb",
    "isAlive",
    "dbe:color_2_b",
    "SpruceButton",
    "getItem",
    "getGameMode",
    "minecraft:border_block",
    "isInAllowedBiome",
    "minecraft:seagrass",
    "BlackCarpet",
    "CherryStandingSign",
    "minecraft:lantern",
    "WeatheredCutCopperSlab",
    "LeatherLeggings",
    "WaxedOxidizedCopperBars",
    "getRadarDetectableBalls",
    "minecraft:cyan_shulker_box",
    "FireResistance",
    "minecraft:roofed_forest_mutated",
    "minecraft:weathered_copper_golem_statue",
    "minecraft:basalt",
    ": 
\u00a7a",
    "Netherrack",
    "PaleOakStandingSign",
    "Beetroot",
    "updateAvailableTransformations",
    "minecraft:iron_boots",
    "minecraft:chainmail_boots",
    "pack.news",
    "minecraft:long_swiftness",
    "minecraft:suspicious_sand",
    "Noteblock",
    "permutationToPlace",
    "BrownCarpet",
    "riding",
    "LongStrength",
    "minecraft:shelter_pottery_sherd",
    "minecraft:melon_stem",
    "minecraft:element_98",
    "GrayCandleCake",
    "updateAuraColor",
    "EndBrickStairs",
    "dbe:aura_sound",
    "minecraft:red_nether_brick_stairs",
    "applyFoodEffect",
    "PinkStainedGlass",
    "GoldBlock",
    "PolishedDiorite",
    "minecraft:element_75",
    "JungleDoubleSlab",
    "minecraft:birch_wood",
    "bottomCenter",
    "minecraft:acacia_leaves",
    "getNpcDialogue",
    "minecraft:smooth_stone_double_slab",
    "minecraft:stonecutter_block",
    "Savanna",
    "getCompletedQuestIds",
    "minecraft:fortune",
    "playComboSoundEffects",
    "setOozaruCamera",
    "WaxedCutCopperStairs",
    "Movement",
    "minecraft:breeze_spawn_egg",
    "HowlPotterySherd",
    "minecraft:iron_bars",
    "getKaiokenToggleButtonConfig",
    "MangroveRoots",
    "getChunkXZ",
    "minecraft:deepslate_iron_ore",
    "includes",
    "Element29",
    "cooldownsMap",
    "oldMasterId",
    "minecraft:netherite_sword",
    "ExposedCopperGrate",
    "LightBlock12",
    "Fire",
    "updateSideBar",
    "minecraft:copper_spear",
    "minecraft:nether_star",
    "\u00a7r\u00a7a\u00a7l>> \u00a7r\u00a7a",
    "reward.zeni",
    "minecraft:undyed_shulker_box",
    "minecraft:zombie_horse_spawn_egg",
    "withState",
    "MusicDisc5",
    "setPlayerFixedItems",
    "minecraft:bamboo_fence",
    "MagentaStainedGlassPane",
    "TubeCoralFan",
    "PolarBear",
    "minecraft:cooked_cod",
    "CherryWallSign",
    "GrayWool",
    "message.quest.error.recentlyStarted",
    "battlePower",
    "loadMasteries",
    "random.levelup",
    "DeadHornCoralFan",
    "entityData",
    "minecraft:netherite_helmet",
    "minecraft:brown_carpet",
    "minecraft:wither",
    "MagentaWool",
    "Protection",
    "ResinBrick",
    "zeni_value",
    "vehicle.drifting",
    "minecraft:birch_forest",
    "minecraft:chain_command_block",
    "minecraft:purple_shulker_box",
    "LukewarmOcean",
    "minecraft:raw_iron",
    "minecraft:milk_bucket",
    "color",
    "CaveVinesBodyWithBerries",
    "minecraft:purpur_block",
    "center",
    "PaleMossCarpet",
    "LightBlock13",
    "minecraft:colored_torch_red",
    "minecraft:infested_cracked_stone_bricks",
    "minecraft:grindstone",
    "BlackCandle",
    "NetheriteSpear",
    "Barrier",
    "HardWhiteStainedGlass",
    "minecraft:pale_oak_shelf",
    "LongLeaping",
    "redeemCode",
    "always",
    "minecraft:magenta_carpet",
    "minecraft:iron_golem",
    "minecraft:tube_coral_block",
    "minecraft:birch_fence_gate",
    "Resgata c\u00f3digos especiais.",
    "minecraft:polished_basalt",
    "minecraft:weathered_lightning_rod",
    "minecraft:orange_concrete",
    "OminousTrialKey",
    "minecraft:ruined_portal",
    "PurpleStainedGlassPane",
    "isValid",
    "setScale",
    "CodBucket",
    "minecraft:piglin",
    "minecraft:light_gray_candle_cake",
    "ChestBoat",
    "ColdOcean",
    "minecraft:ominous_item_spawner",
    "increaseMultiplier",
    "CoarseDirt",
    "world_martial_arts_tournament",
    "minecraft:copper_bars",
    "minecraft:cooked_mutton",
    "StrippedWarpedStem",
    "minecraft:brown_stained_glass",
    "minecraft:acacia_planks",
    "StraySpawnEgg",
    "minecraft:cherry_wall_sign",
    "Blaze",
    "minecraft:tuff_double_slab",
    "Cake",
    "SmoothStone",
    "minecraft:mossy_cobblestone_stairs",
    "YellowStainedGlassPane",
    "minecraft:pillager_outpost",
    "kiPercent",
    "applyBuyEffects",
    "minecraft:colored_torch_purple",
    "BrownCandleCake",
    "ThirdPersonFront",
    "runInAllParticipants",
    "ui.dbe.npcEnmaDaiohReincarnate.text",
    "MelonSlice",
    "minecraft:bamboo_planks",
    "enable",
    "minecraft:waxed_exposed_cut_copper",
    "activateCode",
    "enma_daioh_palace",
    "HardLimeStainedGlassPane",
    "minecraft:cyan_carpet",
    "minecraft:bamboo_trapdoor",
    "addParticipant",
    "LegacyFrozenOcean",
    "minecraft:oak_wood",
    "minecraft:purpur_pillar",
    "scannedEntities",
    "minecraft:mangrove_button",
    "afterEntityHitEntity",
    "isController",
    "BambooJungleHills",
    "Element46",
    "CompoundCreator",
    "minecraft:smithing_table",
    " em 15 segundos... ",
    "PolishedBlackstonePressurePlate",
    "minecraft:brown_concrete",
    "isDeath",
    "minecraft:warped_trapdoor",
    "FrogSpawn",
    "dbe:teleport",
    "minecraft:daylight_detector",
    "minecraft:element_73",
    "Skeleton",
    "minecraft:bamboo_mosaic",
    "DEFEAT_MOBS",
    "minecraft:jungle",
    "randomInt",
    "minecraft:trip_wire",
    "minecraft:polished_andesite_stairs",
    "IronPickaxe",
    "WhiteConcrete",
    "teleportOnStartId",
    "common.bukujyutsu_end",
    "Trapdoor",
    "minecraft:long_nightvision",
    "PolishedTuffStairs",
    "structure_id",
    "minecraft:compound_creator",
    "onHitEntity",
    "ZombiePigmanSpawnEgg",
    "removeSkill",
    "toUpperCase",
    "minecraft:totem_of_undying",
    "minecraft:forest_hills",
    "minecraft:element_31",
    "tournamentId",
    "CoalOre",
    "getAllRegions",
    "minecraft:flint_and_steel",
    "OminousBottle",
    "transformationsData",
    "Element94",
    "LightGrayBundle",
    "minecraft:granite_double_slab",
    "minecraft:element_20",
    "tournament",
    "knocked",
    "PointedDripstone",
    "data",
    "updateAndCompleteActiveQuests",
    "minecraft:smooth_sandstone_stairs",
    "beforePlayerBreakBlock",
    "minecraft:wind_explosion_emitter",
    "Shulker",
    "minecraft:rabbit_hide",
    "minecraft:turtle_scute",
    "minecraft:netherite_scrap",
    "Nether",
    "DioriteSlab",
    "hasColor",
    "minecraft:waterlily",
    "name",
    "minecraft:element_92",
    "minecraft:crimson_sign",
    "minecraft:dead_brain_coral_fan",
    "minecraft:redstone_ore",
    "ShulkerSpawnEgg",
    "OrangeWool",
    "getAllTasks",
    "CopperChain",
    "setLore",
    "minecraft:shulker_shell",
    "DeadBubbleCoralWallFan",
    "HornCoralBlock",
    "minecraft:long_leaping",
    "getRegion",
    "minecraft:warden_spawn_egg",
    "minecraft:mooshroom",
    "minecraft:pale_oak_button",
    "minecraft:desert",
    "OakPlanks",
    "PinkCarpet",
    "donate.text",
    "minecraft:nightvision",
    "minecraft:crimson_fungus",
    "quest.objective.interact_npc",
    "minecraft:mineshaft",
    "Observer",
    "BambooSapling",
    "minecraft:crimson_planks",
    "minecraft:dark_oak_button",
    "LightBlueBundle",
    "dbe:charging_attack",
    "eyes",
    "minecraft:wild_armor_trim_smithing_template",
    "getAllObjectives",
    "minecraft:polished_blackstone_brick_stairs",
    "minecraft:andesite_slab",
    "minecraft:gold_ingot",
    "haircutNotAvailable",
    "HardCyanStainedGlassPane",
    "dbe:entity_registry",
    "length",
    "getSlot",
    "subMenus",
    "minecraft:blackstone_double_slab",
    "message.safeRegion.noPermission",
    "minecraft:bamboo_block",
    "minecraft:purple_stained_glass_pane",
    "HappyGhast",
    "getDate",
    "minecraft:gray_dye",
    "Element41",
    "Looting",
    "minecraft:dead_tube_coral",
    "minecraft:magenta_wool",
    "dig.stone",
    "RedstoneOre",
    "Chicken",
    "hasSkill",
    "PurpleConcrete",
    "MossyStoneBrickSlab",
    "minecraft:infested_chiseled_stone_bricks",
    "minecraft:stripped_acacia_log",
    "tryLearnSkill",
    "minecraft:jungle_trapdoor",
    "on_hit",
    "mastery",
    "charge_bar",
    "minecraft:cat_spawn_egg",
    "message.quest.newQuestAvailable",
    "isValidOpponent",
    "Spider",
    "BirchWallSign",
    "dbe:wheel_rotation",
    "Salmon",
    "minecraft:cold_taiga_hills",
    "RedStainedGlass",
    " foi encontrada.",
    "beforeEntityHurt",
    "minecraft:pig",
    "reason",
    "minecraft:light_blue_wool",
    "afterItemStartUse",
    "minecraft:tadpole_bucket",
    "LimeWool",
    "OrangeHarness",
    "minecraft:lit_redstone_ore",
    "entityDie",
    "SmoothSandstone",
    "minecraft:red_sandstone",
    "minecraft:strength",
    "Horse",
    "minecraft:ender_dragon",
    "unscramble",
    "minecraft:stripped_bamboo_block",
    "minecraft:unpowered_repeater",
    "item",
    "aura",
    "minecraft:burn_pottery_sherd",
    "CherryGrove",
    "_zLevel",
    "minecraft:element_67",
    "opponentOneSpawnLocation",
    "_objective_",
    "dbe:quest_registry",
    "minecraft:light_gray_stained_glass_pane",
    "message.safeRegion.exit",
    "minecraft:element_25",
    "GraniteWall",
    "charAt",
    "maxSteeringAngle",
    "minecraft:infested_deepslate",
    "currentLevel",
    "HoneyBlock",
    "minecraft:oxidized_copper_bulb",
    "container",
    "dbe:menu",
    "RaiserArmorTrimSmithingTemplate",
    "LightGrayConcrete",
    "OcelotSpawnEgg",
    "TripodCamera",
    "YellowDye",
    "DarkOakDoor",
    "minecraft:jagged_peaks",
    "Element96",
    "minecraft:ocelot_spawn_egg",
    "Arrow",
    "setblock ",
    "getStat",
    "SculkSensor",
    "minecraft:healing",
    "convertTimeToRawText",
    "minecraft:mangrove_shelf",
    "minecraft:prismarine_shard",
    "minecraft:element_18",
    "BirchSign",
    "minecraft:pitcher_pod",
    "minecraft:bone",
    "Mainhand",
    "Tnt",
    "ki_bar_frame",
    "Element59",
    "minecraft:music_disc_mellohi",
    "no_cracks",
    "minecraft:axolotl_bucket",
    "CrimsonFungus",
    "DarkPrismarineSlab",
    "PolishedBlackstone",
    "minecraft:birch_double_slab",
    "CherrySlab",
    "minecraft:yellow_harness",
    "structureManager",
    "minecraft:waxed_cut_copper",
    "minecraft:sweet_berry_bush",
    "minecraft:llama_spawn_egg",
    "minecraft:elder_guardian",
    "minecraft:slow_falling",
    "LeafLitter",
    "tryLearnRandomSkill",
    "LitBlastFurnace",
    "currentAuraProperties",
    "CyanHarness",
    "minecraft:pink_tulip",
    "HardBrownStainedGlass",
    "minecraft:unbreaking",
    "lastDamageMultiplier",
    "Redstone",
    "storedAttributes",
    "masterProgress",
    "dbe:has_tail",
    "addAlignment",
    "BrownBundle",
    "

\u00a7r\u00a78",
    "onButtonClick",
    "toFixed",
    "_ki",
    "masterManager",
    "JungleMutated",
    "WindBurst",
    "minecraft:music_disc_tears",
    "indexRegion",
    "addButton",
    "minecraft:jungle_standing_sign",
    "costPerLevel",
    "minecraft:warped_hyphae",
    "ki_protect",
    "GrayGlazedTerracotta",
    "DeepColdOcean",
    "applyRecoil",
    "allowQuests",
    "OakSlab",
    "dbe:modifier",
    "StrippedCrimsonHyphae",
    ", Z: ",
    "minecraft:torchflower_seeds",
    "getNextObjective",
    "hasQuest",
    "getTranslationKey",
    "dbe:hoi_poi_capsule",
    "Sheep",
    "GoldenHelmet",
    "dbe:aura_spark",
    "PaleOakLeaves",
    "GlassPane",
    "Loom",
    "isFriendlyDamage",
    "GoldenLeggings",
    "minecraft:dropper",
    "minecraft:mundane",
    "minecraft:oxidized_copper_trapdoor",
    "OakFence",
    "minecraft:frozen_ocean",
    "ui.dbe.npcKamiSamaCutTail.confirmButton",
    "QuartzOre",
    "minecraft:dead_brain_coral_wall_fan",
    ".title",
    "CopperTrapdoor",
    "getSteering",
    "minecraft:hard_orange_stained_glass_pane",
    "minecraft:white_wool",
    "JunglePressurePlate",
    "minecraft:bell",
    "minecraft:mangrove_trapdoor",
    "minecraft:light_blue_candle_cake",
    "DetectorRail",
    "ShelterPotterySherd",
    "orbs",
    "options",
    "dot",
    "Levitation",
    "BordureIndentedBannerPattern",
    "DeadBubbleCoralFan",
    "_alignment",
    "dbe:dragon_radar_location",
    "minecraft:tube_coral",
    "Element85",
    "PolishedAndesiteDoubleSlab",
    "TripwireHook",
    "WhiteCandleCake",
    "minecraft:element_99",
    "minecraft:nether_wart_block",
    "CherryStairs",
    "minecraft:exposed_copper_bars",
    "PinkTerracotta",
    "baseDamage",
    "minecraft:bubble_column",
    "magnitude",
    "CyanStainedGlassPane",
    "CherryDoor",
    "WindCharge",
    "PurpleWool",
    "setSpeed",
    "saveCooldowns",
    "OxidizedCopperGrate",
    "IceMountains",
    "isInteger",
    "minecraft:crossbow",
    "minecraft:copper_chain",
    "UnderwaterTnt",
    "DarkOakSlab",
    "customComponentParameters",
    "FishingHook",
    "Acesso Antecipado",
    "minecraft:weathered_copper_lantern",
    "CyanWool",
    "_cooldowns",
    "minecraft:end_rod",
    "minecraft:waxed_chiseled_copper",
    "dbe:body_type",
    "minecraft:hell",
    "minecraft:copper_door",
    "camera @s fade time 0 5 0 color 0 0 0",
    "Carrots",
    "minecraft:birch_door",
    "minecraft:red_mushroom",
    "RoofedForest",
    "flying_speed",
    "BlueOrchid",
    "size",
    "minecraft:flower_pot",
    "minecraft:calibrated_sculk_sensor",
    "getInProgressObjectives",
    "PolishedBlackstoneButton",
    "completeTask",
    "dbe:training_orb",
    "safeNumber",
    "findIndex",
    "DecoratedPot",
    "NormalStoneSlab",
    "RoofedForestMutated",
    "Stone",
    "MangroveWallSign",
    "GrayBundle",
    "JungleStandingSign",
    "BrownConcrete",
    "BlueStainedGlass",
    "minecraft:gray_candle_cake",
    "open.wooden_door",
    "ColoredTorchGreen",
    "minecraft:strong_leaping",
    "CreakingHeart",
    ".text",
    "NetheriteHorseArmor",
    "RedSandstoneDoubleSlab",
    "skipAlignmentQuestion",
    "minecraft:lily_of_the_valley",
    "minecraft:orange_candle_cake",
    "memberIds",
    " \u00a7l<< \u00a7r\u00a7a",
    "_color",
    "Cornflower",
    "minecraft:light_block_9",
    "minecraft:diamond_hoe",
    "getFriendshipLevel",
    "StrippedSpruceWood",
    "region_load",
    "minecraft:mangrove_stairs",
    "ResinBrickWall",
    "minecraft:field_masoned_banner_pattern",
    "minecraft:archer_pottery_sherd",
    "minecraft:acacia_sapling",
    "enableEarlyAccess",
    "ingoredTags",
    "blockProtection",
    "GreenConcrete",
    "Stray",
    "minecraft:gray_stained_glass_pane",
    "number",
    "DiamondHoe",
    "ui.dbe.npcEnmaDaioh.title",
    "AlreadyClaimed",
    "minecraft:donkey_spawn_egg",
    "minecraft:purple_carpet",
    "minecraft:arrow",
    "JungleChestBoat",
    "dbe:white_tile",
    "PolishedGraniteSlab",
    "BlueIce",
    "startObjective",
    "saveState",
    "dbe:enma_daioh_palace_front",
    "loadAttributes",
    "minecraft:snort_pottery_sherd",
    "minecraft:redstone",
    "minecraft:gold_block",
    "text",
    "minecraft:light_block_7",
    "afterEvents",
    "minecraft:wither_skull",
    "lookoutLocation",
    "minecraft:exposed_copper_grate",
    "minecraft:hard_light_blue_stained_glass_pane",
    "HardBlueStainedGlassPane",
    "minecraft:light_block_6",
    "loadRewards",
    "minecraft:quick_charge",
    "SnowGolemSpawnEgg",
    "Bogged",
    "health",
    "minecraft:vanishing",
    "dbe:black_flying_nimbus",
    "minecraft:long_poison",
    "RawGold",
    "minecraft:shield",
    "WeepingVines",
    "Piglin",
    "isSaving",
    "Shroomlight",
    "minecraft:element_3",
    "CyanGlazedTerracotta",
    "Sponge",
    "            BP ",
    "Element26",
    "registerEnum",
    "minecraft:normal_stone_stairs",
    "River",
    "WaxedWeatheredCopperGolemStatue",
    "BlastProtection",
    "currentTrainingWeight",
    "minecraft:crafting_table",
    "minecraft:end_stone_brick_slab",
    "WeatheredCopperGrate",
    "minecraft:wooden_door",
    "minecraft:element_118",
    "minecraft:extreme_hills",
    "PiglinBruteSpawnEgg",
    "minecraft:light_gray_shulker_box",
    "LongWeakness",
    "minecraft:beehive",
    "SandstoneSlab",
    "Thick",
    "minecraft:cactus_flower",
    "StickyPistonArmCollision",
    "minecraft:orange_candle",
    "minecraft:zombie_nautilus",
    "Element109",
    ".dialog_",
    "Element39",
    "minecraft:azalea_leaves",
    "YellowWool",
    "projectileHitBlock",
    "minecraft:jungle_wood",
    "getDefaultSpawnLocation",
    "DeepslateBrickSlab",
    "minecraft:element_7",
    "SilkTouch",
    "minecraft:element_53",
    "PoweredRepeater",
    "PaleOakTrapdoor",
    "ChiseledTuffBricks",
    "SpruceHangingSign",
    "INITIAL_XP",
    "CopperOre",
    "getStoredStructure",
    "minecraft:golden_axe",
    "minecraft:disc_fragment_5",
    "message.senzuBeanDaily.korinWarning",
    "ThrownSplash",
    "minecraft:petrified_oak_slab",
    "setModifiedValue",
    "showDialogue",
    "ExposedDoubleCutCopperSlab",
    "HeartOfTheSea",
    "minecraft:coal",
    "minecraft:spruce_chest_boat",
    "minecraft:waxed_weathered_copper_bulb",
    "minecraft:aqua_affinity",
    "amountSource",
    "ZombieNautilusSpawnEgg",
    "minecraft:yellow_wool",
    "lastExecutionTime",
    "minecraft:sculk",
    "lastSerializedData",
    "minecraft:magenta_shulker_box",
    "minecraft:glow_lichen",
    "minecraft:exposed_copper_bulb",
    "kami_sama_main_menu",
    "TrialKey",
    "minecraft:ender_chest",
    "minecraft:bamboo_jungle_hills",
    "getTransformationOrder",
    "delimiter",
    "Element32",
    "minecraft:weeping_vines",
    "minecraft:element_29",
    "solariscore:cracked_state",
    "potara",
    "minecraft:unknown",
    "minecraft:fireball",
    "PaleOakSlab",
    "update",
    "TntMinecart",
    "startFusion",
    "ui.dbe.npcEnmaDaiohMain.neutralText",
    "minecraft:element_81",
    "OxidizedCopperChain",
    "AcaciaStandingSign",
    "minecraft:element_59",
    "PolishedBlackstoneSlab",
    "loserParticipant",
    "minecraft:element_51",
    "minecraft:stripped_acacia_wood",
    "minecraft:copper_leggings",
    "skill.type.",
    "playerInteractWithBlock",
    "loadQuests",
    "WitherSkull",
    "SmoothStoneSlab",
    "minecraft:weathered_copper_grate",
    "minecraft:bamboo_shelf",
    "minecraft:fox_spawn_egg",
    "minecraft:waxed_oxidized_cut_copper_slab",
    "ChiseledPolishedBlackstone",
    "OrangeCandle",
    "SkeletonHorse",
    "minecraft:oxidized_lightning_rod",
    "masterDefinition",
    "DripstoneCaves",
    "camerashake add @s ",
    "Endermite",
    "Glass",
    "IcePlainsSpikes",
    "WaxedWeatheredLightningRod",
    "Saturation",
    "playerBreakBlock",
    "PigSpawnEgg",
    "Silverfish",
    "EnderChest",
    "dbe:ki_attack_color",
    "minecraft:exposed_cut_copper",
    "dbe:fusion_type",
    "minecraft:water_breathing",
    "minecraft:polished_granite_double_slab",
    "minecraft:miner_pottery_sherd",
    "MuddyMangroveRoots",
    "getProgress",
    "zeni",
    "IronGolem",
    "minecraft:lingering_potion",
    "Knockback",
    "minecraft:deepslate_redstone_ore",
    "beforePlayerInteractWithBlock",
    "minecraft:weathered_chiseled_copper",
    "minecraft:quartz_pillar",
    "isLoaded",
    "checkMetamoranConditions",
    "Sharpness",
    "WaxedExposedCopperGolemStatue",
    "GlisteringMelonSlice",
    "minecraft:sticky_piston",
    "AcaciaBoat",
    "minecraft:golden_helmet",
    "minecraft:armadillo_scute",
    "snakePathLoaded",
    "Desert",
    "AcaciaFenceGate",
    "quest.objectiveCompleted",
    "DarkOakDoubleSlab",
    "SkeletonHorseSpawnEgg",
    "BrainCoral",
    "minecraft:lime_carpet",
    "Waterlily",
    "minecraft:wolf",
    "KAIOKEN_TIMES",
    "minecraft:mossy_stone_brick_slab",
    "resolve",
    "minecraft:white_dye",
    "minecraft:diamond_chestplate",
    "minecraft:stripped_mangrove_log",
    "PolishedDioriteDoubleSlab",
    "minecraft:birch_leaves",
    "NetheriteShovel",
    "minecraft:savanna_plateau",
    "minecraft:red_harness",
    "SnoutArmorTrimSmithingTemplate",
    "teleportToRegion",
    "solariscore:leaves",
    "minecraft:copper_chestplate",
    "LightGrayWool",
    "initialized",
    "Snow",
    "playerInventoryItemChange",
    "side_functions",
    "placeFeature",
    "levelRange",
    "Snowball",
    "mastersData",
    "Bundle",
    "minecraft:pale_moss_block",
    "serverData",
    "speed",
    "Hopper",
    "register",
    "Element83",
    "HardWhiteStainedGlassPane",
    "isHiddenActive",
    "FrozenOcean",
    "minecraft:tropical_fish_bucket",
    "responseCallbacks",
    "tryBuyItem",
    "PaleOakChestBoat",
    "removeAllOrbs",
    "minecraft:snow_golem_spawn_egg",
    "isValidSpawnLocation",
    "message.quest.completed",
    "addCurrent",
    "getState",
    "minecraft:red_sandstone_wall",
    "minecraft:zombie",
    "WarpedWartBlock",
    "BlackStainedGlass",
    "ExtremeHillsPlusTreesMutated",
    "PrismarineShard",
    "minecraft:mega_taiga_hills",
    "minecraft:turtle_egg",
    "minecraft:green_shulker_box",
    "Minecart",
    "minecraft:element_63",
    "tag",
    "BambooTrapdoor",
    "minecraft:tuff",
    "BlackCandleCake",
    "minecraft:smooth_red_sandstone_double_slab",
    "aura_boost",
    "minecraft:experience_bottle",
    "claim",
    "GoldenAxe",
    "ChiseledBookshelf",
    "LlamaSpit",
    "MusicDiscTears",
    "NetherBrickFence",
    "minecraft:waxed_weathered_copper_chest",
    "setFusion",
    "Channeling",
    "ZombieSpawnEgg",
    "minecraft:armadillo",
    "EndRod",
    "Prismarine",
    "onStop",
    "TubeCoralBlock",
    "stringify",
    "Mending",
    "Element61",
    "BlackShulkerBox",
    "minecraft:element_80",
    "BrownStainedGlass",
    "setActionBar",
    "Element65",
    "minecraft:warped_roots",
    "GraniteDoubleSlab",
    "isExpired",
    "minecraft:warped_wall_sign",
    "minecraft:redstone_lamp",
    "minecraft:tuff_stairs",
    "registerDialogue",
    "label",
    "Dispenser",
    "minecraft:blaze_rod",
    "minecraft:twisting_vines",
    "MangroveSign",
    "ZoglinSpawnEgg",
    "DeepslateBricks",
    "minecraft:mangrove_standing_sign",
    "LongNightvision",
    "WarpedRoots",
    "WaxedWeatheredDoubleCutCopperSlab",
    "PaleOakBoat",
    "DeepslateTiles",
    " \u00a78x",
    "minecraft:wither_skeleton_spawn_egg",
    "WitherRose",
    "grantRewards",
    "minecraft:biome_tinted_leaves_particle",
    "GlowLichen",
    "max_ki",
    "getHighestPriorityColorOverrides",
    "InfestedChiseledStoneBricks",
    "PearlescentFroglight",
    "DeepslateTileDoubleSlab",
    "minecraft:fire",
    "minecraft:birch_sign",
    "colorId",
    "minecraft:creeper_spawn_egg",
    "minecraft:gray_harness",
    "StoneBrickDoubleSlab",
    "finalizeWishes",
    "Bell",
    "minecraft:diamond_boots",
    "partnerId",
    "minecraft:light_blue_stained_glass_pane",
    "minecraft:purple_dye",
    "minecraft:golden_spear",
    "HardGrayStainedGlassPane",
    "GoldenSpear",
    "isSafeZoneLocation",
    "Riptide",
    "minecraft:nether_brick_fence",
    "minecraft:strong_harming",
    "UnpoweredRepeater",
    "Lectern",
    "minecraft:spear",
    "Granite",
    "minecraft:strider",
    "MangrovePlanks",
    "CamelSpawnEgg",
    "WindCharged",
    "minecraft:copper_sword",
    "minecraft:health_boost",
    "EndCrystal",
    "DeadFireCoralFan",
    "DarkoakWallSign",
    "ExposedCopperBulb",
    "minecraft:husk_spawn_egg",
    "Expired",
    "minecraft:normal_stone_double_slab",
    "tryStartTournament",
    "fusion",
    "minecraft:turtle_master",
    "legendary",
    "OrangeTerracotta",
    "Element55",
    "destination",
    "checkCompatibility",
    "minecraft:piston_arm_collision",
    "_race",
    "dimensionId",
    "minecraft:dark_oak_sapling",
    "Element93",
    "cross",
    "minecraft:infested_stone_bricks",
    "BrainCoralFan",
    "minecraft:polished_granite_stairs",
    "minecraft:brown_mushroom_block",
    "minecraft:copper_grate",
    "GlowFrame",
    "BambooChestRaft",
    "minecraft:mesa_plateau_stone",
    "getMaster",
    "minecraft:oxidized_copper_golem_statue",
    "vehicleState",
    "BubbleCoralBlock",
    "minecraft:bubble_coral_wall_fan",
    "minecraft:cauldron",
    "attackSpeed",
    "getDragonBallBySourceTypeId",
    "randomTickSpeed",
    "dbe:dragon_ball_warn",
    "GlowSquidSpawnEgg",
    "reward.z_points",
    "GhastSpawnEgg",
    "minecraft:oxidized_copper_lantern",
    "message.quest.started",
    "RespawnAnchor",
    "minecraft:mending",
    "minecraft:efficiency",
    "minecraft:bread",
    "WoodenDoor",
    "minecraft:crimson_button",
    "getEquipment",
    "minecraft:oxidized_cut_copper_stairs",
    "HardCyanStainedGlass",
    "minecraft:bow",
    "QuartzStairs",
    "minecraft:campfire",
    "minecraft:phantom",
    "tickingarea remove ",
    "divider",
    "minecraft:emerald_block",
    "Element48",
    "minecraft:element_6",
    "minecraft:skeleton",
    "Mundane",
    "getAllQuests",
    "HardPinkStainedGlass",
    "minecraft:light_block_4",
    "minecraft:fire_protection",
    "zLevel",
    "minecraft:orange_harness",
    "fog @s remove hyperbolic_time_chamber",
    "LargeAmethystBud",
    "minecraft:element_105",
    "dbe:starttournament",
    "minecraft:end_portal_frame",
    "HardMagentaStainedGlass",
    "dbe:not_destroyed_by_ki_attacks",
    "PolishedBlackstoneBrickDoubleSlab",
    "minecraft:xp_orb",
    "donate.title",
    "entitiesData",
    "WoodenSpear",
    "minecraft:dragon_fireball",
    "Shears",
    "minecraft:bat_spawn_egg",
    "Element89",
    "ResinBricks",
    "BurnPotterySherd",
    "WaterBreathing",
    "minecraft:desert_hills",
    "WeatheredCutCopper",
    "RedDye",
    "RepeatingCommandBlock",
    "DioriteDoubleSlab",
    "minecraft:pink_stained_glass_pane",
    "CONCENTRATION_COOLDOWN_MS",
    "minecraft:silence_armor_trim_smithing_template",
    "minecraft:parrot",
    "minecraft:iron_golem_spawn_egg",
    "minecraft:blue_stained_glass_pane",
    "minecraft:waxed_exposed_double_cut_copper_slab",
    "TuffDoubleSlab",
    "minecraft:glowstone",
    "minecraft:cut_sandstone_double_slab",
    "LargeFern",
    "minecraft:purple_stained_glass",
    "minecraft:witch",
    "isNaN",
    "hideAllExcept",
    "usingTrainingWeight",
    "finishTournament",
    "minecraft:hay_block",
    "tickSpeed",
    "dragonBallConfig",
    "startTraining",
    "BambooShelf",
    "minecraft:sand",
    "startCharge",
    "minecraft:hard_pink_stained_glass_pane",
    "Day",
    "BlueDye",
    "dimensionRegionManager",
    "minecraft:polished_blackstone_pressure_plate",
    "ExposedCopperChest",
    "showWishSelectionMenu",
    "CommandBlock",
    "strafeCooldown",
    "Sculk",
    "minecraft:weathered_cut_copper",
    "ui.dbe.selectRace.text",
    "minecraft:birch_pressure_plate",
    "dragon_ball",
    "Infested",
    "isTransformed",
    "Element75",
    "minecraft:hard_yellow_stained_glass",
    "isGuarding",
    "CarrotOnAStick",
    "PurpurDoubleSlab",
    "minecraft:polished_tuff_stairs",
    "metamoran_dance",
    "AzaleaLeaves",
    "StrongLeaping",
    "dbe:ki_attack",
    "MangroveWood",
    "minecraft:brown_candle",
    "minecraft:cut_sandstone",
    "minecraft:netherite_hoe",
    "PolishedBlackstoneStairs",
    "LeatherHelmet",
    "minecraft:smooth_sandstone_double_slab",
    "nameTag",
    "Oozing",
    "Element84",
    "Ocean",
    "minecraft:pink_candle_cake",
    "minecraft:dead_brain_coral_block",
    "minecraft:waxed_copper_door",
    "interact_npc",
    "minecraft:dragon_head",
    "NetheriteAxe",
    "ParrotSpawnEgg",
    "removeValue",
    "minecraft:spruce_fence_gate",
    "JungleFence",
    "set",
    "minecraft:magenta_stained_glass_pane",
    "minecraft:raw_copper",
    "minecraft:redstone_wire",
    "TRAINING_POINTS_BONUS",
    "total",
    "keepOnDeath",
    "Parched",
    "East",
    "Trident",
    "_combatManager",
    "Potion",
    "minecraft:bamboo_double_slab",
    "minecraft:iron_helmet",
    "minecraft:weathered_cut_copper_stairs",
    "minecraft:dark_oak_door",
    "WaxedExposedCutCopper",
    "charge_ki_attack",
    "isGenerated",
    "BreezeRod",
    "minecraft:copper_trapdoor",
    "minecraft:element_36",
    "minecraft:purple_wool",
    "minecraft:blaze_spawn_egg",
    "DesertHills",
    "minecraft:llama_spit",
    "getDensity",
    "auraEnabled",
    "minecraft:wooden_axe",
    "minecraft:lime_concrete",
    "Barrel",
    "attributeId",
    "minecraft:cherry_sign",
    "minecraft:red_concrete_powder",
    "quest.reward.zeni",
    "join",
    "getTailModeButtonOptions",
    "activeGenders",
    "PaleOakFence",
    "displayForm",
    "WarpedPressurePlate",
    "minecraft:copper_nugget",
    "minecraft:oak_slab",
    "minecraft:diorite_wall",
    "minecraft:element_112",
    "minecraft:polished_diorite_stairs",
    "getEquippedItem",
    "minecraft:cooked_beef",
    "message.learn.error.1",
    "Rabbit",
    "SuspiciousStew",
    "ExposedCopper",
    "StrongPoison",
    "spawnInstance",
    "minecraft:lightning_rod",
    "MangrovePressurePlate",
    "minecraft:wind_charged",
    "minecraft:trapdoor",
    "minecraft:bogged",
    "minecraft:deepslate",
    "listObjectives",
    "dbe:gravity_machine_delimitation",
    "minecraft:cookie",
    "DangerPotterySherd",
    "NetherBrickSlab",
    "_health",
    "InfestedCrackedStoneBricks",
    "minecraft:cherry_double_slab",
    "ui.dbe.alignmentQuestion.forEvilButton",
    "minecraft:element_54",
    "barberEditable",
    "minecraft:skeleton_horse",
    "CopperNugget",
    "behaviorsMap",
    "requirements",
    "removeTail",
    "slerp",
    "DarkPrismarineDoubleSlab",
    "CobbledDeepslate",
    "fall",
    "minecraft:blue_terracotta",
    "minecraft:spruce_slab",
    "minecraft:iron_hoe",
    "minecraft:nether_brick_stairs",
    "PrismarineStairs",
    "minecraft:big_dripleaf",
    "WaxedCopper",
    "minecraft:dried_ghast",
    "minecraft:sea_pickle",
    "YellowHarness",
    "minecraft:iron_leggings",
    "onClick",
    "minecraft:ancient_city",
    "minecraft:acacia_double_slab",
    "GoldenApple",
    "CopperDoor",
    "minecraft:enchanted_golden_apple",
    "GreenStainedGlass",
    "PoweredComparator",
    "minecraft:polished_granite",
    "minecraft:lilac",
    "FilledMap",
    "minecraft:gilded_blackstone",
    "DarkPrismarineStairs",
    "minecraft:exposed_cut_copper_stairs",
    "setProperties",
    "random",
    "minecraft:web",
    "LapisBlock",
    "minecraft:flow_banner_pattern",
    " 0 ",
    "minecraft:snow",
    "minecraft:amethyst_block",
    "FrogSpawnEgg",
    "enma_daioh_main_menu",
    "minecraft:honeycomb_block",
    "advanceToNext",
    "minecraft:underwater_tnt",
    "minecraft:music_disc_5",
    "minecraft:crimson_shelf",
    "minecraft:element_13",
    "minecraft:loyalty",
    "minecraft:dark_oak_planks",
    "minecraft:cherry_stairs",
    "green",
    "WhiteCarpet",
    "fixed",
    "minecraft:brain_coral",
    "StrongSlowness",
    "minecraft:dragon_egg",
    "WaxedExposedDoubleCutCopperSlab",
    "minecraft:jungle_log",
    "minecraft:element_48",
    "camera @s set minecraft:free ease 0.1 linear pos ^-3^5^-5 facing ^-3^^10",
    "CutSandstoneDoubleSlab",
    "minecraft:acacia_fence",
    "minecraft:haste",
    "onStepOn",
    "getCurrentAuraProperties",
    "


",
    "WetSponge",
    "Element57",
    "Element15",
    "Pillager",
    "getDamageChance",
    "CyanStainedGlass",
    "dataManager",
    "message.changeHair.withoutCutsWarning",
    "DeepslateBrickWall",
    "minecraft:diamond_ore",
    "minecraft:cow",
    "minecraft:bamboo_button",
    "minecraft:light_block_2",
    "PinkPetals",
    "minecraft:bamboo_mosaic_stairs",
    "minecraft:dead_bubble_coral_wall_fan",
    "SoulsandValley",
    "ui.dbe.functions.title",
    "minecraft:cyan_concrete",
    "minecraft:chainmail_leggings",
    "minecraft:cobblestone_double_slab",
    "minecraft:mangrove_sign",
    "MusicDiscPrecipice",
    "minecraft:roofed_forest",
    "private",
    "minecraft:plenty_pottery_sherd",
    "PaleGarden",
    "Element17",
    "AcaciaShelf",
    "onPlayerBreak",
    "ZombieHorseSpawnEgg",
    "Parrot",
    "minecraft:nether_brick_slab",
    "StickyPiston",
    "LightningRod",
    "entityRemove",
    "minecraft:rideable",
    "Reseta os dados de um ou mais jogadores.",
    "minecraft:green_glazed_terracotta",
    "BrownMushroomBlock",
    "minecraft:smooth_quartz_double_slab",
    "WaxedOxidizedCopperTrapdoor",
    "minecraft:deepslate_tile_stairs",
    "minecraft:shaper_armor_trim_smithing_template",
    "NetheritePickaxe",
    "applyCameraShake",
    "saveToWorld",
    "NetherWartBlock",
    "minecraft:oak_hanging_sign",
    "dbe:is_death",
    "minecraft:azalea",
    "eventsMap",
    "getMastery",
    "minecraft:element_115",
    "restartCooldown",
    "minecraft:colored_torch_green",
    "minecraft:chorus_flower",
    "Brush",
    "minecraft:wind_burst",
    "RedCandleCake",
    "SmoothQuartzSlab",
    "minecraft:red_tulip",
    "ThrownTrident",
    "Element102",
    "minecraft:element_28",
    "redeem.lore",
    "minecraft:copper_bulb",
    "playerPermissionLevel",
    "WarpedStem",
    "unbreaking",
    "comboTickLock",
    "clear",
    "LitRedstoneLamp",
    "minecraft:light_gray_bundle",
    "addTail",
    "isTaskEntity",
    "minecraft:spruce_double_slab",
    "common.explode",
    "dbe:aura_type",
    "restoreHealth",
    "ensureBaseTransformation",
    "SpruceWood",
    "playerSwingStart",
    "minecraft:skull_banner_pattern",
    "SilenceArmorTrimSmithingTemplate",
    "QuartzBlock",
    "minecraft:crimson_standing_sign",
    "createAndRegisterModifier",
    "minecraft:porkchop",
    "getTopmostBlock",
    "BlueHarness",
    "minecraft:polished_deepslate_stairs",
    "Glowstone",
    "fromCharCode",
    "ui.dbe.transformations.title",
    "EnchantingTable",
    "minecraft:strong_turtle_master",
    "OrangeCarpet",
    "minecraft:oxidized_copper_chain",
    "CobblestoneWall",
    "GrayDye",
    "CrackedDeepslateTiles",
    "minecraft:absorption",
    "Sistema de combate n\u00e2o funciona em jogadores.",
    "minecraft:trident",
    "WeatheredDoubleCutCopperSlab",
    "minecraft:element_8",
    "isCooldownExpired",
    "minecraft:carrot",
    "minecraft:prismarine_double_slab",
    "minecraft:cherry_door",
    "common.ki_sense",
    "CartographyTable",
    "StoneBrickWall",
    "minecraft:iron_pickaxe",
    "minecraft:piston",
    "minecraft:chiseled_tuff",
    "description",
    "SpruceSlab",
    "detectNearestEntity",
    "dbe:reset",
    "YellowStainedGlass",
    "minecraft:dead_bubble_coral_block",
    "minecraft:cherry_leaves",
    "minecraft:daylight_detector_inverted",
    "minecraft:smooth_stone",
    "subtract",
    "Element72",
    "minecraft:crimson_wall_sign",
    "minecraft:armadillo_spawn_egg",
    "SmallAmethystBud",
    "CrimsonFenceGate",
    "minecraft:yellow_carpet",
    "minecraft:speed",
    "minecraft:waxed_weathered_copper_bars",
    "spawnItem",
    "minecraft:deep_lukewarm_ocean",
    "WeatheredChiseledCopper",
    "minecraft:cartography_table",
    "failObjective",
    "PurpleDye",
    "minecraft:golden_rail",
    "AcaciaPlanks",
    "Down",
    "minecraft:lime_stained_glass_pane",
    "BambooStandingSign",
    "RedstoneLamp",
    "minecraft:cut_copper_slab",
    "Strength",
    "minecraft:breach",
    "getVelocity",
    "biome",
    "addBehavior",
    "JungleLeaves",
    "functionSlot",
    "TrialOmen",
    "minecraft:swiftness",
    "Element30",
    " Speed: ",
    "BirchWood",
    "Ruins",
    "currentPoints",
    "Mace",
    "minecraft:cherry_fence_gate",
    "solariscore:door",
    "IronTrapdoor",
    "dbe:sword_impact",
    "minecraft:wall_banner",
    "MushroomIsland",
    "fog @s push dbe:fog_hyperbolic_time_chamber hyperbolic_time_chamber",
    "Potato",
    "minecraft:element_95",
    "StoneShovel",
    "minecraft:music_disc_cat",
    "HappyGhastSpawnEgg",
    "CherrySign",
    "LightBlueWool",
    "Vanishing",
    "DriedKelpBlock",
    "minecraft:cold_beach",
    "Multishot",
    "minecraft:acacia_stairs",
    "WeatheredCopperChain",
    "minecraft:dolphin_spawn_egg",
    "WaxedExposedCopperChain",
    "victim",
    "LimeBundle",
    "minecraft:stripped_birch_wood",
    "minecraft:torchflower_crop",
    "LEVEL",
    "SpruceShelf",
    "DaylightDetectorInverted",
    "disabled",
    "backRight",
    "IronBoots",
    "minecraft:llama",
    "getRecommendedLevel",
    "neutral",
    "WaxedExposedCopperLantern",
    "minecraft:hard_red_stained_glass_pane",
    "WaxedOxidizedLightningRod",
    "CrimsonPlanks",
    "OrangeGlazedTerracotta",
    "PhantomMembrane",
    "minecraft:oak_stairs",
    "ZombieHorse",
    "LabTable",
    "isActionBlocked",
    "Armadillo",
    "Torneio_de_artes_marciais_mundial",
    "BlueCarpet",
    "MangroveStairs",
    "minecraft:potion",
    "minecraft:orange_shulker_box",
    "minecraft:diamond_shovel",
    "minecraft:brown_egg",
    "MusicDiscCreator",
    "entity_died",
    "minecraft:hard_magenta_stained_glass",
    "minecraft:wall_sign",
    "kiSense",
    "DarkOakStairs",
    "ExposedCopperBars",
    "minecraft:coal_block",
    "minecraft:exposed_copper_trapdoor",
    "getHeadLocation",
    "AcaciaSign",
    "masteries",
    "LightGrayCarpet",
    "AquaAffinity",
    "minecraft:brewer_pottery_sherd",
    "minecraft:bordure_indented_banner_pattern",
    "minecraft:warped_stairs",
    "IronAxe",
    "NetheriteUpgradeSmithingTemplate",
    "color0",
    "minecraft:poison",
    "ProjectileProtection",
    "shouldDisplayForm",
    "PaleOakShelf",
    "minecraft:cooked_rabbit",
    "minecraft:warm_ocean",
    "minecraft:oak_sign",
    "minecraft:mangrove_fence",
    "minecraft:night_vision",
    "minecraft:spider",
    "minecraft:powder_snow",
    "Basalt",
    "useSkill",
    "Podzol",
    "FlowPotterySherd",
    "transformation",
    "TallGrass",
    "owner",
    "minecraft:exposed_copper_chest",
    "minecraft:element_108",
    "minecraft:cod_spawn_egg",
    "shop",
    "_kiSense",
    "CookedMutton",
    "FermentedSpiderEye",
    "raceId",
    "east",
    "ArcherPotterySherd",
    "NetherBrickWall",
    "MossyCobblestone",
    "minecraft:oxidized_copper_grate",
    "SpiderSpawnEgg",
    "minecraft:breeze",
    "minecraft:pale_oak_boat",
    "minecraft:evocation_illager",
    "optionValues",
    "mentor",
    "minecraft:element_21",
    "south",
    "minecraft:tuff_bricks",
    "health_bar_frame",
    "isEarlyAccessEnabled",
    "minecraft:mud_bricks",
    "minecraft:mangrove_log",
    "Beehive",
    "GreenBundle",
    "west",
    "minecraft:warped_shelf",
    "minecraft:guster_banner_pattern",
    "ui.dbe.npc",
    "minecraft:oxidized_copper_bars",
    "minecraft:exposed_copper_golem_statue",
    "entityRidingOn",
    "minecraft:netherite_chestplate",
    "Flame",
    "lastUsedAt",
    "minecraft:birch_boat",
    "minecraft:pitcher_crop",
    "SnowGolem",
    "CookedPorkchop",
    "RedStainedGlassPane",
    "JungleTrapdoor",
    "minecraft:feather_falling",
    "minecraft:tadpole",
    "minecraft:name_tag",
    "WallBanner",
    "FireworkRocket",
    "start",
    "SmallFireball",
    "minecraft:iron_nugget",
    "notifyNewTransformationUnlock",
    "SoulCampfire",
    "minecraft:red_candle_cake",
    "Use para ver os dados de jogadores.",
    "StrippedCherryLog",
    "runTimeout",
    "ChorusPlant",
    "minecraft:birch_button",
    "CyanCarpet",
    "BambooFenceGate",
    "ui.dbe.quest.objectives",
    "shop.item.",
    "ControlSchemeCamera",
    "WaxedWeatheredCopperLantern",
    "EchoShard",
    "minecraft:splash_potion",
    "minecraft:flowing_lava",
    "minecraft:element_16",
    "StructureVoid",
    "validatePlayerAccess",
    "SilverfishSpawnEgg",
    "minecraft:stripped_dark_oak_log",
    "minecraft:trader_llama",
    "minecraft:mangrove_boat",
    "minecraft:music_disc_blocks",
    "hasOwn",
    "HardGrayStainedGlass",
    "stopTraining",
    "Potatoes",
    "minecraft:resin_brick_wall",
    "minecraft:waxed_cut_copper_stairs",
    "Ghast",
    "WaxedCutCopper",
    "InvalidRaceError",
    "minecraft:jungle_stairs",
    "DragonBreath",
    "WoodenAxe",
    "minecraft:cherry_planks",
    "defaultColors",
    "SoulTorch",
    "ui.dbe.statistics.text",
    "minecraft:painting",
    "BambooSlab",
    "Z_POINTS",
    "minecraft:resin_block",
    "upgradeCost",
    "requiredFriendshipLevel",
    "PolishedBlackstoneWall",
    "itemTypeId",
    "dbe:drive_test_car",
    "minecraft:prismarine_wall",
    "Offhand",
    "StoneButton",
    "Fortune",
    "minecraft:brick_stairs",
    "minecraft:yellow_bundle",
    "minecraft:dead_bubble_coral_fan",
    "RaidOmen",
    "NetheriteHelmet",
    "minecraft:dark_oak_boat",
    "FatalPoison",
    "common.fusion_potara",
    "CopperGrate",
    "PolishedBlackstoneBricks",
    "minecraft:infested_mossy_stone_bricks",
    "minecraft:warped_wart_block",
    "Sniffer",
    "minecraft:piglin_banner_pattern",
    "minecraft:white_bundle",
    "minecraft:brown_mushroom",
    "minecraft:black_stained_glass_pane",
    "BrownHarness",
    "minecraft:pufferfish_spawn_egg",
    "afterWorldLoad",
    "EnderCrystal",
    "fusionHandler",
    "StoneStairs",
    "minecraft:dead_horn_coral_block",
    "saiyan_tail",
    "minecraft:mining_fatigue",
    "setDirection",
    "opponentTwoSpawnLocation",
    "HardGlassPane",
    "removeRegionFromIndex",
    "_skills",
    "PhantomSpawnEgg",
    "YellowConcretePowder",
    "TurtleHelmet",
    "TurtleEgg",
    "minecraft:pale_oak_leaves",
    "inTransition",
    "loadRace",
    "minecraft:polished_tuff_wall",
    "LimeConcrete",
    "createInitialBracket",
    "PitcherPlant",
    "minecraft:apple",
    "ki_consume",
    "minecraft:crimson_nylium",
    "minecraft:smooth_stone_slab",
    "Element33",
    "minecraft:warped_nylium",
    "maxItems",
    "N\u00e3o foram encontradas informa\u00e7\u00f5es para as seguintes entidades do DBE:
- ",
    "Sunflower",
    "minecraft:grove",
    "Bed",
    "minecraft:pointed_dripstone",
    "availableTransformations",
    "updateColors",
    "minecraft:portal",
    "onHit",
    "minecraft:honey_bottle",
    "minecraft:iron_shovel",
    "BrainCoralBlock",
    "dbe:hyperbolic_time_chamber",
    "minecraft:pale_oak_log",
    "minecraft:deep_cold_ocean",
    "JungleEdgeMutated",
    "76810dwDKbd",
    "minecraft:purple_candle",
    "NetheriteSword",
    "WhiteTulip",
    "setCurrentTransformationIndex",
    "minecraft:spruce_stairs",
    "OchreFroglight",
    "defaultKiColor",
    "distanceToTarget",
    "dbe:redeem",
    "minecraft:bamboo_sapling",
    "minecraft:noteblock",
    "SprucePressurePlate",
    "TadpoleSpawnEgg",
    "minecraft:netherite_block",
    "updatePermissions",
    "minecraft:end_stone_brick_wall",
    "minecraft:red_concrete",
    "ui.dbe.quest.rewards",
    "AmethystShard",
    "minecraft:mangrove_swamp",
    "getUpgradeCost",
    "minecraft:mangrove_roots",
    "spawnedEntities",
    "tryConsumeSlotItemAsFuel",
    "FlowBannerPattern",
    "minecraft:verdant_froglight",
    "VillagerV2",
    "minecraft:village",
    "minecraft:turtle_helmet",
    "dbe:skill",
    "WaxedCopperBulb",
    "minecraft:strider_spawn_egg",
    "Emerald",
    "ChiseledStoneBricks",
    "setGender",
    "Enderman",
    "SnortPotterySherd",
    "removeAlignment",
    "minecraft:flower_forest",
    "filter",
    "Element49",
    "minecraft:element_24",
    "ticksPerLayer",
    "RedMushroom",
    "loadCooldowns",
    "PrismarineDoubleSlab",
    "minecraft:cherry_log",
    "saveOnNextTick",
    "minecraft:element_84",
    "CopperBulb",
    "ui.dbe.npcKorin.title",
    "AndesiteDoubleSlab",
    "minecraft:mangrove_slab",
    "minecraft:red_nether_brick_double_slab",
    "setModifier",
    "addEffect",
    "getAllBehaviors",
    "customization.gender",
    "minecraft:pink_wool",
    "registerMaster",
    "PandaSpawnEgg",
    "replace",
    "GoldenHorseArmor",
    "minecraft:waxed_weathered_copper_lantern",
    "findNearbyPlayer",
    "close.wooden_door",
    "isOnGround",
    "BlackstoneStairs",
    "snake_path_1",
    "Element74",
    "StonePressurePlate",
    "StrippedJungleWood",
    "minecraft:stripped_warped_hyphae",
    "_guard",
    "minecraft:golden_carrot",
    "TaigaMutated",
    "minecraft:blue_orchid",
    "minecraft:prismarine_bricks_stairs",
    "string",
    "SHADOW_DUMMY_COOLDOWN_MS",
    "SpruceStandingSign",
    "date.secondsAbbreviated1Char",
    "HardLimeStainedGlass",
    "minecraft:goat_horn",
    "minecraft:cow_spawn_egg",
    "getAllNpcDialogues",
    "Mesa",
    "waitTicks",
    "GrassPath",
    "BeeNest",
    "minecraft:amethyst_cluster",
    "WoodenButton",
    "Mud",
    "minecraft:obsidian",
    "splice",
    "masteryPercent",
    "minecraft:salmon_bucket",
    "minecraft:hard_purple_stained_glass_pane",
    "Element37",
    "tiers",
    "minecraft:river",
    "VillagerSpawnEgg",
    "evil",
    "minecraft:raid_omen",
    "Fox",
    "minecraft:oak_sapling",
    "cos",
    "minecraft:pale_oak_slab",
    "minecraft:golden_apple",
    "_skillsContainer",
    "minecraft:light_block_13",
    "CopperChestplate",
    "runJob",
    "minecraft:cut_red_sandstone_double_slab",
    "IronLeggings",
    "minecraft:axolotl_spawn_egg",
    "CreeperSpawnEgg",
    "minecraft:underwater_movement",
    "GlowSquid",
    "4020888rKNnpp",
    "minecraft:brown_wool",
    "minecraft:desert_mutated",
    "Grove",
    "minecraft:red_nether_brick_wall",
    "minecraft:bamboo_slab",
    "questData",
    "isProtectedLocation",
    "minecraft:bamboo_stairs",
    "Element117",
    "worldLocked",
    "MagentaGlazedTerracotta",
    "validateAndUnlockMissions",
    "BirchSapling",
    "Element112",
    "DamagedAnvil",
    "SpruceDoubleSlab",
    "MagmaCube",
    "PinkCandle",
    "minecraft:pink_petals",
    "minecraft:chiseled_red_sandstone",
    "StandingBanner",
    "WitherSkeleton",
    "minecraft:white_concrete_powder",
    "SheepSpawnEgg",
    "tutorial.message.npc_4",
    "dbe:color_3",
    "Morning",
    "trainingPoints",
    "updateKiManipulationColor",
    "GrayCandle",
    "BambooSign",
    "getTournament",
    "creator",
    "NetheriteScrap",
    "LilyOfTheValley",
    "ui.dbe.questList.title",
    "NetherSprouts",
    "minecraft:waxed_copper_bulb",
    "minecraft:diamond_horse_armor",
    "OxidizedCopperGolemStatue",
    "Element100",
    "SmithingTable",
    "itemStartUse",
    "isComplete",
    "normalize",
    "object",
    "minecraft:brush",
    "forEach",
    "SmoothQuartzStairs",
    "PaleOakDoubleSlab",
    "minecraft:element_107",
    "BrickWall",
    "visit_lookout",
    "WeatheredCopperBulb",
    "MushroomStem",
    "testCollision",
    "FireworkStar",
    "StrippedCrimsonStem",
    "InfestedMossyStoneBricks",
    "fusionInProgress",
    "solariscore:egg_count",
    "BirchForest",
    "minecraft:cracked_nether_bricks",
    "JungleLog",
    "SweetBerryBush",
    "minecraft:element_40",
    "minecraft:element_111",
    "minecraft:bamboo",
    "Honeycomb",
    "CherryDoubleSlab",
    "minecraft:element_90",
    "minecraft:ward_armor_trim_smithing_template",
    "setInputLock",
    "StriderSpawnEgg",
    "FireCoralWallFan",
    "minecraft:jungle_double_slab",
    "getPlayers",
    "minecraft:lure",
    "PrizePotterySherd",
    "minecraft:mutton",
    "EndPortal",
    "applyRegionEffects",
    "skillsMap",
    "SlowFalling",
    "every",
    "MossyStoneBrickStairs",
    "GreenCarpet",
    "AndesiteStairs",
    "MagmaCream",
    "SavannaPlateau",
    "CherryWood",
    "lastEventId",
    "message.quest.objective.failed",
    "calculateDamageMultiplier",
    "getEquipmentSlot",
    "minecraft:goat",
    "ClayBall",
    "PlayerHead",
    "TuffWall",
    "switchToWalk",
    "minecraft:cherry_pressure_plate",
    "GrayConcrete",
    "modifierData",
    "minecraft:rib_armor_trim_smithing_template",
    "minecraft:pumpkin_seeds",
    "minecraft:element_74",
    "minecraft:magenta_terracotta",
    "PumpkinSeeds",
    "random.break",
    "minecraft:netherrack",
    "minecraft:mushroom_island_shore",
    "MossyStoneBrickDoubleSlab",
    "LitSmoker",
    "questManager",
    "DarkOakButton",
    "LightGrayTerracotta",
    "TrailRuins",
    "HardRedStainedGlassPane",
    "trainingMultiplier",
    "DeepWarmOcean",
    "minecraft:waxed_weathered_copper_trapdoor",
    "minecraft:brick_slab",
    "emptySlotsCount",
    "activeCustomizations",
    "minecraft:andesite_double_slab",
    "CherryButton",
    "CopperPickaxe",
    "minecraft:jigsaw",
    "lerp",
    "Element11",
    "getBlock",
    "spawnEntities",
    "MagentaCarpet",
    "setBlockType",
    "MusicDiscFar",
    "WeatheredCopperBars",
    "minecraft:fire_coral_fan",
    "ui.dbe.gravityMachine.title",
    "CrimsonWallSign",
    "SpruceFenceGate",
    "minecraft:magenta_glazed_terracotta",
    "isHalloween",
    "block",
    "PrismarineWall",
    "minecraft:mushroom_stew",
    "dbe:color",
    "minecraft:weathered_copper",
    "minecraft:copper_torch",
    "HardBlackStainedGlassPane",
    "minecraft:is_cooked",
    "Pufferfish",
    "animation.player.metamoran_dance_left",
    "minecraft:drowned_spawn_egg",
    "minecraft:pale_oak_wood",
    "minecraft:recovery_compass",
    "Bookshelf",
    "ui.dbe.npcIgnored.",
    "minecraft:hard_green_stained_glass_pane",
    "spawnBeam",
    "Swampland",
    "minecraft:chiseled_copper",
    "Obsidian",
    "CherryLog",
    "common.teleport1",
    "lastComboTicks",
    "server",
    "GameDirectors",
    "onUse",
    "activeIcons",
    "NetherBrickStairs",
    "AcaciaLeaves",
    "minecraft:deny",
    "modifierIds",
    "minecraft:deepslate_copper_ore",
    "minecraft:player",
    "WardArmorTrimSmithingTemplate",
    "minecraft:lush_caves",
    "subscribe",
    "getFuel",
    "ZombiePigman",
    "minecraft:hard_blue_stained_glass",
    "minecraft:deep_frozen_ocean",
    "EyeArmorTrimSmithingTemplate",
    "minecraft:element_17",
    "minecraft:small_amethyst_bud",
    "CraftingTable",
    "WarpedSign",
    "RawCopperBlock",
    "world: 
\u00a7a",
    "minecraft:polished_tuff",
    "BlueConcrete",
    "getKiFistBonus",
    "minecraft:crimson_fence",
    "minecraft:leather",
    "minecraft:smooth_sandstone",
    "minecraft:blue_candle_cake",
    "MangroveFenceGate",
    "alignment.",
    "minecraft:orange_stained_glass",
    "BlackConcretePowder",
    "sendMessage",
    "minecraft:blackstone_wall",
    "minecraft:village_hero",
    "updateSubtitle",
    "minecraft:spruce_fence",
    "BambooHangingSign",
    "dbe:fusion_player_",
    "StrippedAcaciaWood",
    "Agent",
    "Element18",
    "HopperMinecart",
    "minecraft:weathered_copper_bars",
    "MushroomIslandShore",
    "hyperbolic_time_chamber_join_door",
    "BirchTrapdoor",
    "minecraft:binding",
    "minecraft:stripped_pale_oak_log",
    "weapon",
    "defeat_enemy",
    "Weaving",
    "WaxedExposedCutCopperSlab",
    "LightBlueCandleCake",
    "spectatorSpawn",
    "dbe:transformation",
    "minecraft:element_32",
    "isJumping",
    "minecraft:mossy_stone_brick_wall",
    "minecraft:brain_coral_block",
    "minecraft:cracked_polished_blackstone_bricks",
    "minecraft:purple_glazed_terracotta",
    "GrayHarness",
    "minecraft:soul_lantern",
    "biome.",
    "minecraft:stripped_mangrove_wood",
    "minecraft:pink_bundle",
    "reset",
    "mob.shenron.appear",
    "getCurrentFusion",
    "minecraft:black_dye",
    "minecraft:birch_forest_hills",
    "message.unlockedTransformation",
    "minecraft:brain_coral_wall_fan",
    "ColdTaiga",
    "minecraft:jungle_sapling",
    "applyDodgeEffects",
    "show",
    "minecraft:light_block_3",
    "minecraft:hoglin_spawn_egg",
    "MournerPotterySherd",
    "rewardTypesMap",
    "isDoubleJump",
    "minecraft:waxed_exposed_lightning_rod",
    "minecraft:light_blue_harness",
    "ChorusFruit",
    "minecraft:mossy_cobblestone_wall",
    "dbe:fuel",
    "minecraft:skull_pottery_sherd",
    "minecraft:cobbled_deepslate_slab",
    ""] start_riding @s",
    "max",
    "minecraft:dandelion",
    "liquidInertia",
    "unlocked_transformation_ids",
    "minecraft:ocean",
    "NetheriteBoots",
    "willpower",
    "Smoker",
    "suffix",
    "SculkShrieker",
    "minecraft:quartz_double_slab",
    "acos",
    "tryTeleportToLocation",
    "applyFriction",
    "minecraft:hard_orange_stained_glass",
    "minecraft:lime_concrete_powder",
    "_redeem",
    "loadIcons",
    "dbe:pirate_robot",
    "minecraft:zombie_horse",
    "GoldOre",
    "region.",
    "setColorRGB",
    "PurpleCarpet",
    "minecraft:cyan_candle_cake",
    "minecraft:element_110",
    "EndPortalFrame",
    "GoatSpawnEgg",
    "CopperBlock",
    "minecraft:resin_brick",
    "minecraft:oak_boat",
    "canCutTail",
    "tracked",
    "minecraft:music_disc_otherside",
    "YellowCarpet",
    "minecraft:potatoes",
    "minecraft:element_64",
    "dbe:potara_sphere",
    "StrippedAcaciaLog",
    "comboMultiplier",
    "minecraft:smooth_quartz_slab",
    "getIndex",
    "GreenStainedGlassPane",
    "RedSandstoneSlab",
    "isCompleted",
    "CyanConcrete",
    "RedCandle",
    "Allay",
    "CherryPlanks",
    "minecraft:density",
    "FlowerBannerPattern",
    "minecraft:exposed_copper_door",
    "minecraft:horn_coral_fan",
    "Define a ra\u00e7a de um ou mais jogadores",
    "minecraft:extreme_hills_mutated",
    "minecraft:dark_oak_fence",
    "minecraft:hard_black_stained_glass_pane",
    "minecraft:element_46",
    "minecraft:cardinal_direction",
    "SandstoneStairs",
    "minecraft:chest_boat",
    "minecraft:light_blue_carpet",
    "LightBlock1",
    "objectivesSet",
    "BirchFenceGate",
    "minecraft:peony",
    "minecraft:swampland",
    "BlueStainedGlassPane",
    "redeem",
    "minecraft:cherry_button",
    "minecraft:mooshroom_spawn_egg",
    "BlackstoneSlab",
    "IronHoe",
    "addRider",
    "minecraft:mangrove_hanging_sign",
    "_masteries",
    "FlintAndSteel",
    "minecraft:trial_key",
    "minecraft:smooth_quartz",
    "targetBattlePower",
    "minecraft:brick_wall",
    "FrostWalker",
    "minecraft:polar_bear_spawn_egg",
    "claimedCodes",
    "dbe:learn",
    "petrify",
    "SweetBerries",
    "Slime",
    "propertyId",
    "ExtremeHillsPlusTrees",
    "ForestHills",
    "LitDeepslateRedstoneOre",
    "Regeneration",
    "PrismarineSlab",
    "Element8",
    "MudBrickWall",
    "TotemOfUndying",
    "normal",
    "cachedBattlePower",
    "getChunkRegions",
    "despawnEntities",
    "Cactus",
    "currentIndex",
    "minecraft:oak_chest_boat",
    "Camel",
    "fusionModifier",
    "IronNugget",
    "minecraft:dark_prismarine",
    "BigDripleaf",
    "minecraft:firefly_bush",
    "ZombieVillager",
    "minecraft:enchantable",
    "damagingEntity",
    "updateSpeed",
    "minecraft:iron_trapdoor",
    "Element108",
    "BambooBlock",
    "minecraft:magma",
    "minecraft:oak_fence",
    "burst_move",
    "minecraft:waxed_oxidized_chiseled_copper",
    "minecraft:element_100",
    "minecraft:tuff_brick_wall",
    "minecraft:element_10",
    "getButtonState",
    "minecraft:raw_iron_block",
    "dbe:wheel_speed",
    "minecraft:acacia_boat",
    "CherryFenceGate",
    "minecraft:mangrove_double_slab",
    "minecraft:gunpowder",
    "getFormatedDescription",
    "HeartbreakPotterySherd",
    "EnchantedBook",
    "Spyglass",
    "minecraft:moss_block",
    "minecraft:leaf_litter",
    "WhiteHarness",
    "minecraft:element_113",
    "minecraft:cocoa_beans",
    "Coal",
    "colors",
    "minecraft:quartz_block",
    "minecraft:element_33",
    "GreenDye",
    "statistics",
    "Element58",
    "ExposedChiseledCopper",
    "NetheriteNautilusArmor",
    "minecraft:element_45",
    "Exibe dados do mundo",
    "minecraft:black_candle",
    "HornCoral",
    "PolishedDioriteStairs",
    "minecraft:pink_terracotta",
    "afterPlayerSwingStart",
    "minecraft:cyan_glazed_terracotta",
    ".name",
    "pausable",
    "ui.dbe.selectHair.title",
    "minecraft:savanna_mutated",
    "off",
    "minecraft:glass_pane",
    "MooshroomSpawnEgg",
    "MangroveShelf",
    "UndyedShulkerBox",
    "CatSpawnEgg",
    "CaveSpiderSpawnEgg",
    "minecraft:thick",
    "isPassive",
    "BirchShelf",
    "minecraft:cyan_terracotta",
    "CrackedDeepslateBricks",
    "minecraft:hard_brown_stained_glass_pane",
    "ScrapePotterySherd",
    "minecraft:mangrove_propagule",
    "minecraft:music_disc_relic",
    "minecraft:copper_pickaxe",
    "GreenWool",
    "DarkOakTrapdoor",
    "minecraft:gray_shulker_box",
    "DarkPrismarine",
    "StrippedSpruceLog",
    "minecraft:birch_stairs",
    "friendshipLevel",
    "StrippedPaleOakLog",
    "minecraft:chiseled_tuff_bricks",
    "minecraft:mud_brick_stairs",
    "ui.dbe.statistics.title",
    "minecraft:bedrock",
    "HayBlock",
    "minecraft:dead_fire_coral",
    "minecraft:shroomlight",
    " vs ",
    "minecraft:multi_block_part",
    "Monument",
    "FireAspect",
    "minecraft:red_stained_glass",
    "_attributes",
    "IronChestplate",
    "minecraft:lit_pumpkin",
    "minecraft:diamond_nautilus_armor",
    "DirtWithRoots",
    "getChunk",
    "VerdantFroglight",
    "Creeper",
    "Leaping",
    "minecraft:frog",
    "minecraft:stray_spawn_egg",
    "camera",
    "slot",
    "bring_fish_for_karin",
    "ui.dbe.alignmentQuestion.forMySelfButton",
    "minecraft:rabbit_foot",
    "minecraft:baked_potato",
    "CookedRabbit",
    "SwiftSneak",
    "completedQuests",
    "Tropicalfish",
    "minecraft:trader_llama_spawn_egg",
    "HeavyWeightedPressurePlate",
    "ZombieNautilus",
    "minecraft:regeneration",
    "getItemFuelValue",
    "Camera",
    "minecraft:stripped_oak_log",
    "Element35",
    "minecraft:swift_sneak",
    "minecraft:dead_tube_coral_fan",
    "AcaciaTrapdoor",
    "minecraft:purpur_slab",
    "FrostedIce",
    "minecraft:jungle_leaves",
    "SmoothSandstoneSlab",
    "statId",
    "exit",
    "minecraft:cake",
    "getByIndex",
    "PaleOakWallSign",
    "CopperLantern",
    "MusicDiscMellohi",
    "dbe:color_1_b",
    "maxDurability",
    "parseData",
    "startsWith",
    "minecraft:bee_nest",
    "setTitle",
    "minecraft:carrots",
    "minecraft:end_bricks",
    "TuffBrickDoubleSlab",
    "LightGrayShulkerBox",
    "offset",
    "minecraft:light_gray_candle",
    "minecraft:cobblestone_wall",
    "minecraft:zoglin",
    "minecraft:glow_ink_sac",
    "minecraft:heavy_weighted_pressure_plate",
    "PinkStainedGlassPane",
    "ThrownLingering",
    "YellowBundle",
    "minecraft:stone_shovel",
    "minecraft:dark_prismarine_stairs",
    "minecraft:cod",
    "minecraft:crimson_pressure_plate",
    "minecraft:copper_nautilus_armor",
    "GusterBannerPattern",
    "minecraft:dark_oak_wood",
    "CamelHusk",
    "StrongHealing",
    "Loyalty",
    "O valor fornecido n\u00e3o \u00e9 um n\u00famero v\u00e1lido.",
    "ExposedCutCopper",
    "minecraft:dirt",
    "minecraft:magenta_bundle",
    "minecraft:sandstone_double_slab",
    "TropicalFishBucket",
    "LitPumpkin",
    "minecraft:brown_bundle",
    "itemUse",
    "minecraft:npc",
    "CreakingSpawnEgg",
    "MusicDiscCreatorMusicBox",
    "updateState",
    "chunksCache",
    "BoggedSpawnEgg",
    "Calcite",
    "biomeId",
    "minecraft:black_carpet",
    "dbe:removemodifier",
    "TheEnd",
    "Unbreaking",
    "AllaySpawnEgg",
    "SnowLayer",
    "EndermiteSpawnEgg",
    "BladePotterySherd",
    "getRandomSpawnLocation",
    "shadowTraining",
    "public",
    "Element68",
    "WaxedCopperChest",
    "cancelationReason",
    "breaksBlocks",
    "minecraft:quartz_slab",
    "StrippedWarpedHyphae",
    "SlimeSpawnEgg",
    "minecraft:mangrove_leaves",
    "BlazeRod",
    "recoverConstitution",
    "getAll",
    "minecraft:cut_red_sandstone",
    "isStoring",
    "getMonth",
    "faceToVector",
    "ChestMinecart",
    "grantReward",
    "Element27",
    "skill.learned",
    "fly",
    "minecraft:husk",
    "WaxedWeatheredCutCopper",
    "Element105",
    "minecraft:fire_coral",
    "some",
    "Compass",
    "guard",
    "minecraft:underwater_torch",
    "solariscore:growth",
    "dbe:is_defending",
    "ArmsUpPotterySherd",
    "Teleporta entidades para regi\u00f5es espec\u00edficas do add-on.",
    "minecraft:snowball",
    "MusicDisc11",
    "minecraft:weathered_cut_copper_slab",
    "minecraft:element_87",
    "minecraft:mossy_stone_brick_stairs",
    "Nenhuma miss\u00e3o com o ID ",
    "spawnParticle",
    "enmaDaiohPalaceLoaded",
    "minecraft:spruce_sign",
    "AzureBluet",
    "minecraft:chorusfruit",
    "minecraft:blue_candle",
    "distributeRewards",
    "Element1",
    "CobbledDeepslateDoubleSlab",
    "CrimsonDoor",
    "Element104",
    "LightBlock3",
    "completeQuest",
    "Use para aprender novas habilidades.",
    "SplashPotion",
    "GildedBlackstone",
    "hitLog",
    "disable",
    "PetrifiedOakSlab",
    "Diorite",
    "minecraft:punch",
    "setCurrentAura",
    "round",
    "CrimsonNylium",
    "minecraft:black_wool",
    "minecraft:waxed_weathered_double_cut_copper_slab",
    "minecraft:awkward",
    "minecraft:blue_concrete",
    "Noon",
    "minecraft:yellow_concrete_powder",
    "TuffBrickSlab",
    "minecraft:popped_chorus_fruit",
    "parse",
    "minecraft:long_strength",
    "_modifiedValue",
    "Fern",
    "minecraft:diamond_spear",
    "addFriendshipPoints",
    "minecraft:soul_sand",
    "minecraft:waxed_weathered_copper_golem_statue",
    "minecraft:cocoa",
    "extent",
    "ChippedAnvil",
    "EndStone",
    "minecraft:zombie_villager_v2",
    "WarpedNylium",
    "minecraft:fletching_table",
    "DiamondSword",
    "minecraft:light_blue_dye",
    "minecraft:green_candle_cake",
    "minecraft:acacia_hanging_sign",
    "Bamboo",
    "minecraft:dripstone_block",
    "minecraft:mesa_plateau_stone_mutated",
    "Elytra",
    "minecraft:chemical_heat",
    "minecraft:villager_v2",
    "minecraft:pillager_spawn_egg",
    "minecraft:stripped_jungle_wood",
    "minecraft:zombie_pigman",
    "minecraft:villager_spawn_egg",
    "minecraft:yellow_stained_glass",
    "OxidizedCopper",
    "minecraft:piglin_brute",
    "minecraft:purple_bundle",
    "TubeCoralWallFan",
    "minecraft:sniffer",
    "DepthStrider",
    "DarkOakWood",
    "getNextMainQuestData",
    "SprucePlanks",
    "DiamondHelmet",
    "raceModifier",
    "buyUsingPoints",
    "DeadBubbleCoral",
    "WaxedOxidizedCopperChain",
    "minecraft:mace",
    "ui.dbe.quest.startButton",
    "rewardId",
    "ExposedCopperChain",
    "minecraft:fern",
    "minecraft:red_bundle",
    "minecraft:yellow_shulker_box",
    "IronDoor",
    "TallDryGrass",
    "minecraft:hoglin",
    "setColorProperty",
    "ExperienceBottle",
    "catalog",
    "spawnPoint",
    "AndesiteWall",
    "minecraft:creaking",
    "NetheriteIngot",
    "MangroveLeaves",
    "minecraft:bubble_coral",
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
    "minecraft:element_15",
    "minecraft:waxed_exposed_copper_chest",
    "SoulSoil",
    "minecraft:nausea",
    "MuleSpawnEgg",
    "minecraft:magenta_concrete",
    "hasRegion",
    "minecraft:waxed_exposed_copper_bulb",
    "isNpcDialogue",
    "minecraft:fishing_hook",
    "LongInvisibility",
    "getAlignment",
    "CrimsonStandingSign",
    "minecraft:magenta_candle",
    "minecraft:red_mushroom_block",
    "slice",
    "DarkOakChestBoat",
    "startQuest",
    "minecraft:cave_spider_spawn_egg",
    "CobbledDeepslateSlab",
    "minecraft:music_disc_13",
    "onRandomTick",
    "minecraft:netherite_shovel",
    "Bread",
    "Frame",
    "HardGlass",
    "showMenu",
    "Element5",
    "applyDamage",
    "minecraft:prismarine_stairs",
    "minecraft:soul_fire",
    "LushCaves",
    "DeepFrozenOcean",
    "Poison",
    "DeepslateTileSlab",
    "canSenseKi",
    "registerModifier",
    "buttonText",
    "minecraft:standing_sign",
    "ParchedSpawnEgg",
    "isPetrified",
    "minecraft:shulker_spawn_egg",
    "TrappedChest",
    "PaleHangingMoss",
    "dbe:setmodifier",
    "minecraft:element_26",
    "InsufficientBalance",
    "WitherSkeletonSkull",
    "minecraft:warped_forest",
    "currentTransformation",
    "confirm_reincarnate",
    "entity",
    "minecraft:breeze_rod",
    "CutSandstoneSlab",
    "Egg",
    "LightBlueShulkerBox",
    "EnchantedGoldenApple",
    "applyImpulse",
    "afterProjectileHitBlock",
    "WarpedTrapdoor",
    "minecraft:panda_spawn_egg",
    "minecraft:angler_pottery_sherd",
    "Element23",
    "minecraft:large_fern",
    "ExposedCutCopperStairs",
    "shoot",
    "minecraft:cobblestone_slab",
    "getDialogueKeys",
    "CutCopperSlab",
    "beforeEvents",
    "tryStoreEntitiesFromLocation",
    "Andesite",
    "npc",
    "RedNetherBrickSlab",
    "SpruceStairs",
    "minecraft:salmon_spawn_egg",
    "increaseMastering",
    "ui.dbe.questList.questButton",
    "score",
    "minecraft:trapped_chest",
    "calculateModifiedMeleeDamage",
    "CarvedPumpkin",
    "spawnIndicator",
    "minecraft:pitcher_plant",
    "growable_block",
    "\u00a7r\u00a79",
    "getAllOptionIds",
    "Element13",
    "getNearbyChunks",
    "minecraft:green_bundle",
    "WarpedDoubleSlab",
    "ElderGuardian",
    "minecraft:bamboo_hanging_sign",
    "minecraft:jungle_planks",
    "RedConcrete",
    "minecraft:shulker",
    "minecraft:white_stained_glass",
    "unlockedSkills",
    "ExposedCopperLantern",
    "minecraft:hard_cyan_stained_glass_pane",
    "RedMushroomBlock",
    "GoldenPickaxe",
    "instances",
    "hexToRgb",
    "minecraft:frosted_ice",
    "ShortGrass",
    "minecraft:music_disc_strad",
    "cancel",
    "Element53",
    "hasCooldown",
    "minecraft:silverfish_spawn_egg",
    "_combo",
    "SpruceWallSign",
    "AncientDebris",
    "LightBlueStainedGlassPane",
    "minecraft:slime_spawn_egg",
    "LightBlueCarpet",
    "minecraft:extreme_hills_edge",
    "minecraft:coarse_dirt",
    "STAMINA",
    "spawnEvent",
    "minecraft:gray_candle",
    "minecraft:cut_red_sandstone_slab",
    "PiglinSpawnEgg",
    "WaxedExposedCopperDoor",
    "RedTerracotta",
    "minecraft:packed_ice",
    "WaxedExposedCopperBars",
    "JungleFenceGate",
    "minecraft:fire_coral_block",
    "BrownMushroom",
    "getRotation",
    "minecraft:cherry_slab",
    "minecraft:white_stained_glass_pane",
    "ignored_entities",
    "minecraft:music_disc_chirp",
    "triggerEvent",
    "PurpleGlazedTerracotta",
    "buttonCallbacks",
    "Element22",
    "day",
    "push",
    "minecraft:end_portal",
    "minecraft:stripped_warped_stem",
    "minecraft:orange_stained_glass_pane",
    "minecraft:ender_crystal",
    "getMultiplier",
    "PillagerSpawnEgg",
    "Plains",
    "StrongSwiftness",
    "minecraft:sunflower_plains",
    "minecraft:stray",
    "PitcherPod",
    "minecraft:end_city",
    "minecraft:bush",
    "scale",
    "Lava",
    "HardMagentaStainedGlassPane",
    "dbe:part",
    "WarpedWallSign",
    "minecraft:element_22",
    "Panda",
    "minecraft:pale_oak_hanging_sign",
    "dbe:level",
    "minecraft:polished_andesite_slab",
    "alignment",
    "minecraft:dried_kelp_block",
    "minecraft:strong_poison",
    "minecraft:red_nether_brick_slab",
    "LimeHarness",
    "isGoalReached",
    "FrozenPeaks",
    "Beef",
    "skill.disabled",
    "TorchflowerSeeds",
    "ExposedCutCopperSlab",
    "female",
    "minecraft:hard_gray_stained_glass",
    "getDragonBalls",
    "getTransformationByIndex",
    "GraniteSlab",
    "664MWpIXX",
    "minecraft:wandering_trader_spawn_egg",
    "minecraft:magenta_candle_cake",
    "minecraft:element_39",
    "minecraft:element_1",
    "night",
    "SmoothRedSandstoneStairs",
    "BirchForestHills",
    "Element62",
    "ride @s stop_riding",
    "minecraft:tuff_slab",
    "minecraft:jump_boost",
    "Boat",
    "Define certos valores (n\u00edvel, pontos de treinamento, etc.).",
    "minecraft:bamboo_wall_sign",
    "minecraft:axolotl",
    "playerCustomization",
    "minecraft:cyan_candle",
    "CrimsonDoubleSlab",
    "dimension",
    "placeStoredStructure",
    "frontRight",
    "PaleOakPressurePlate",
    "minecraft:light_gray_concrete",
    "selectedTransformation",
    "ui.dbe.skills.emptyText",
    "minecraft:golden_dandelion",
    "GlassBottle",
    "minecraft:waxed_double_cut_copper_slab",
    "LimeCandleCake",
    "StrippedMangroveWood",
    "minecraft:wandering_trader",
    "korin_main_menu",
    "MusicDiscRelic",
    "increaseCallbacks",
    "RedNetherBrickStairs",
    "minecraft:element_70",
    "LongSlowness",
    "palette",
    "minecraft:evoker_spawn_egg",
    "minecraft:frozen_peaks",
    "minecraft:depth_strider",
    "Transforma jogadores.",
    "getElapsedTime",
    "masteriesMap",
    "getBiome",
    "isSkillActive",
    "setFlyModeProperty",
    "minecraft:lime_stained_glass",
    "PinkDye",
    "WhiteShulkerBox",
    "minecraft:looting",
    "PoppedChorusFruit",
    "MudBricks",
    "minecraft:stone_brick_slab",
    "QuickCharge",
    "minecraft:element_62",
    "Awkward",
    "dbe:customization_",
    "GoatHorn",
    "setAvailableTransformations",
    "MossyCobblestoneWall",
    "spawnOnStart",
    "EndCity",
    "WeatheredCopperDoor",
    "minecraft:horse_spawn_egg",
    "winnerParticipant",
    "OakStairs",
    "minecraft:cyan_stained_glass_pane",
    "BuddingAmethyst",
    "minecraft:quartz_stairs",
    "next",
    "currentValue",
    "rotateX",
    "FloweringAzalea",
    "kiColor",
    "HoglinSpawnEgg",
    "DeepslateBrickStairs",
    "generateLore",
    "setPoweredState",
    "minecraft:polished_blackstone",
    "PowderSnowBucket",
    "CactusFlower",
    "Element38",
    "updateAura",
    "addTag",
    "minecraft:golden_chestplate",
    "minecraft:honey_block",
    "GhastTear",
    "ENABLED",
    "minecraft:breath_of_the_nautilus",
    "minecraft:mud_brick_wall",
    "minecraft:birch_chest_boat",
    "DeepslateGoldOre",
    "minecraft:andesite_wall",
    "minecraft:diamond_axe",
    "minecraft:oak_planks",
    "Thorns",
    "minecraft:short_grass",
    "Element111",
    "addSpeed",
    "minecraft:acacia_wood",
    "minecraft:trial_spawner",
    "codes",
    "minecraft:hard_light_gray_stained_glass",
    "mob.sheep.shear",
    "minecraft:crimson_hanging_sign",
    "color1",
    "scriptEventReceive",
    "canPlayerBuild",
    "minecraft:magenta_stained_glass",
    "minecraft:mud_brick_slab",
    "ui.dbe.alignmentQuestion.toProtectButton",
    "WaxedCopperGolemStatue",
    "direction",
    "minecraft:music_disc_stal",
    "message.summon.obstructedArea",
    "none",
    "findValidSpawnLocation",
    "minecraft:element_9",
    "minecraft:spruce_sapling",
    "ignoreAttackBar",
    "dbe:power_fruit",
    "quest.",
    "WitchSpawnEgg",
    "playerHasPatronCode",
    "warn",
    "minecraft:saddle",
    "levelData",
    "addStat",
    "BlackWool",
    "SmoothSandstoneStairs",
    "preDialogCount",
    "rawtext",
    "isArmorVisible",
    "OakHangingSign",
    "ChainmailChestplate",
    "Element34",
    "currentMasterId",
    "SandstoneWall",
    "clearAll",
    "minecraft:copper_horse_armor",
    "OxidizedCutCopperSlab",
    "Hunger",
    "OrangeCandleCake",
    "afterPlayerSpawn",
    "tryTransform",
    "WarpedForest",
    "Seagrass",
    "VexArmorTrimSmithingTemplate",
    "BlueCandleCake",
    "_zeni",
    "Beacon",
    "minecraft:cut_copper_stairs",
    "DiamondChestplate",
    "worldLoad",
    "resolveDialogueBody",
    "minecraft:cooldown",
    "minecraft:dark_oak_trapdoor",
    "minecraft:fortress",
    "optionCount",
    "FireProtection",
    "ChiseledSandstone",
    "DeadFireCoral",
    "PurpurSlab",
    "shouldDodge",
    "minecraft:sniffer_spawn_egg",
    "skillsModifier",
    "dbe:color_2",
    "SnowySlopes",
    "getProperty",
    "WaxedWeatheredCopperDoor",
    "TropicalFishSpawnEgg",
    "BlueTerracotta",
    "minecraft:element_41",
    "currentTransformationIndex",
    "RedSand",
    "ColoredTorchBlue",
    "minecraft:piglin_brute_spawn_egg",
    "triggerOozaruStomp",
    "defense",
    "1639463PmEIWb",
    "ZombieVillagerSpawnEgg",
    "minecraft:mangrove_chest_boat",
    "beforePlayerInteractWithEntity",
    "minecraft:enderman_spawn_egg",
    "minecraft:bamboo_jungle",
    "minecraft:element_69",
    "LeatherBoots",
    "fog @s remove world_martial_arts_tournament",
    "minecraft:furnace",
    "entity_definitions",
    "minecraft:polished_tuff_double_slab",
    "minecraft:music_disc_11",
    "WhiteWool",
    "WardenSpawnEgg",
    "rewardsSet",
    "ingoredBlocks",
    "minecraft:fireworks_rocket",
    "BoneBlock",
    "describeQuests",
    "canLearnSkill",
    "OrangeConcrete",
    "message.quest.error.safeRegion",
    "ignoredEntities",
    "transformationModifier",
    "minecraft:jungle_shelf",
    "DeepslateEmeraldOre",
    "Element99",
    "minecraft:infinity",
    "minecraft:oak_leaves",
    "minecraft:magma_cube",
    "getBaseTransformation",
    "BambooFence",
    "updateProgress",
    "minecraft:element_79",
    "spawnRadius",
    "WaxedLightningRod",
    "explosionPower",
    "snake_path_4",
    "spawnShenronFromDragonBall",
    "modifiers",
    "dbe:aura_boost",
    "dialogCount",
    "dbe:techniques",
    "initiator",
    "minecraft:polished_andesite_double_slab",
    "minecraft:dark_oak_log",
    "select_race",
    "minecraft:sheep_spawn_egg",
    "minecraft:fatal_poison",
    "callback",
    "minecraft:stone_pressure_plate",
    "Cow",
    "minecraft:stripped_oak_wood",
    "YellowCandle",
    "CyanTerracotta",
    "minecraft:blast_furnace",
    "CopperLeggings",
    "PumpkinPie",
    "generateLootFromBlock",
    "Wither",
    "minecraft:shears",
    "dbePlayer",
    "minecraft:jungle_door",
    "minecraft:protection",
    "kaiokenModifier",
    "keys",
    "minecraft:chiseled_resin_bricks",
    "getLightLevel",
    "minecraft:ice_plains_spikes",
    "minecraft:music_disc_creator",
    "minecraft:spider_spawn_egg",
    "minecraft:deepslate_brick_stairs",
    "StoneSword",
    "minecraft:thorns",
    "soundEffect",
    "DeepslateRedstoneOre",
    "advancedCombat",
    "applyKaiokenDamage",
    "LightBlock7",
    "removeCurrent",
    "calculateRewardFromEnemies",
    "dbe:scouter",
    "skill.kaioken.times",
    "minecraft:polished_tuff_slab",
    "music.game.world_martial_arts_tournament_intro",
    "minecraft:ender_dragon_spawn_egg",
    "minecraft:wheat_seeds",
    "canStart",
    "jumpState",
    "minecraft:redstone_block",
    "minecraft:dispenser",
    "Blackstone",
    "npcId",
    "minecraft:tnt_minecart",
    "Dirt",
    "WhiteConcretePowder",
    "PolishedDeepslateSlab",
    "getCurrentMaster",
    "Element36",
    "minecraft:waxed_exposed_copper",
    "PurpleHarness",
    "minecraft:camera",
    "SoulSpeed",
    "WarpedFungus",
    "minecraft:buried_treasure",
    "minecraft:netherite_axe",
    "Vault",
    "minecraft:green_stained_glass",
    "minecraft:long_slow_falling",
    "CobbledDeepslateStairs",
    "addPercentage",
    "PinkBundle",
    "minecraft:waxed_oxidized_copper_door",
    "inCooldown",
    "dbe:keep_on_death",
    "skill_unlocked",
    "WaxedWeatheredCopperBars",
    "BrainCoralWallFan",
    "DolphinSpawnEgg",
    "minecraft:creeper_banner_pattern",
    "StrongHarming",
    "minecraft:wooden_hoe",
    "sin",
    "Candle",
    "InfestedStone",
    "cracked",
    "minecraft:oxidized_copper_chest",
    "fusionData",
    "minecraft:is_meat",
    "DarkOakHangingSign",
    "provider",
    "minecraft:ghast",
    "dbe:shop_registry",
    "minecraft:element_56",
    "minecraft:bowl",
    "Deny",
    "minecraft:pale_garden",
    "BeeSpawnEgg",
    "RedSandstone",
    "quest.objective.enter_region",
    "load",
    "WaxedOxidizedCopperLantern",
    "getWishesMade",
    "WaxedOxidizedChiseledCopper",
    "Water",
    "regionId",
    "minecraft:coast_armor_trim_smithing_template",
    "getEnchantments",
    "minecraft:lime_bundle",
    "objectives",
    "minecraft:element_50",
    "minecraft:hard_white_stained_glass_pane",
    "\u00a7eIniciando luta ",
    "minecraft:carved_pumpkin",
    "actionFormData",
    "TorchflowerCrop",
    "cooldownManager",
    "max_cracked",
    "minecraft:polished_blackstone_stairs",
    "SpruceSapling",
    "WitherSkullDangerous",
    "WeatheredCutCopperStairs",
    "senzu_bean_daily",
    "minecraft:smooth_sandstone_slab",
    "getKiProtectBonus",
    "increaseSpeed",
    "JungleShelf",
    "YellowShulkerBox",
    "selected_technique_index",
    "enter_biome",
    "Element76",
    "DoubleCutCopperSlab",
    "CrimsonStairs",
    "minecraft:cyan_stained_glass",
    "setType",
    "loadTasks",
    "minecraft:element_93",
    "multipliers",
    "minecraft:poppy",
    "dbe:actionform",
    "BatSpawnEgg",
    "alignmentValue",
    "armor.equip_generic",
    "selectedSlotIndex",
    "BirchPressurePlate",
    "minecraft:trial_omen",
    "StrippedOakLog",
    "iconPath",
    "minecraft:mule_spawn_egg",
    "getTotalSkillKiDrain",
    "minecraft:long_slowness",
    "minecraft:packed_mud",
    "minecraft:waxed_exposed_copper_grate",
    "message.learn.error.3",
    "rgbToTuple",
    "minecraft:large_amethyst_bud",
    "cachedBehaviors",
    "minecraft:long_invisibility",
    "updateIcons",
    "minecraft:ink_sac",
    "skillTypesMap",
    "minecraft:leaping",
    "spirit",
    "curled",
    "minecraft:polished_granite_slab",
    "minecraft:end_stone",
    " \u00a7u",
    "
\u00a7l\u00a7a  PATRON  ",
    "saveMasteries",
    "minecraft:nether_brick_double_slab",
    "minecraft:gray_concrete",
    "MusicDiscLavaChicken",
    "minecraft:blue_concrete_powder",
    "WaxedExposedCopperTrapdoor",
    "dbe:quest",
    "minecraft:wither_rose",
    "minecraft:pale_oak_fence",
    "dbe:senzu_bean",
    "Cookie",
    "EnderEye",
    "minecraft:dirt_with_roots",
    "BrickBlock",
    "getRiders",
    "minecraft:brown_terracotta",
    "minecraft:bamboo_mosaic_double_slab",
    "Grindstone",
    "minecraft:copper_helmet",
    "minecraft:zombie_nautilus_spawn_egg",
    "EmeraldOre",
    "getAllPlayers",
    "PaleMossBlock",
    "BorderBlock",
    "IronHorseArmor",
    "ui.dbe.npcKamiSamaMain.cutTailButton",
    "combatManager",
    "dbe:damage_indicator",
    "minecraft:ominous_trial_key",
    "isInActiveMode",
    "getEntityHit",
    "cooldown",
    "minecraft:golden_leggings",
    "WanderingTrader",
    "minecraft:taiga",
    "StrippedBambooBlock",
    "minecraft:stick",
    "minecraft:frog_spawn",
    "minecraft:creeper",
    "PinkHarness",
    "MobSpawner",
    "indexOf",
    "scanDragonBalls",
    "RedstoneTorch",
    "Element91",
    "code",
    "staminaCost",
    "MangroveDoor",
    "PrismarineBricksStairs",
    "notSkills",
    "minecraft:ochre_froglight",
    "syncEntityRegionState",
    "CopperHelmet",
    "Element44",
    "Bucket",
    "minecraft:acacia_trapdoor",
    "onTimedExecution",
    "DarkOakFenceGate",
    "RibArmorTrimSmithingTemplate",
    "PolishedDeepslateWall",
    "addAttribute",
    "RedGlazedTerracotta",
    "lookout",
    "minecraft:prize_pottery_sherd",
    "removeIcon",
    "ArmadilloScute",
    "TraderLlama",
    "minecraft:lava_bucket",
    "damage",
    "minecraft:cat",
    "spawnSound",
    "resetModifiedValue",
    "NormalStoneDoubleSlab",
    "startMetamoranFusion",
    "solariscore:door_hinge_bit",
    "minecraft:wayfinder_armor_trim_smithing_template",
    "isTransformationAvailable",
    "minecraft:dark_prismarine_slab",
    "minecraft:creeper_head",
    "Element113",
    "minecraft:rabbit_spawn_egg",
    "minecraft:wither_spawn_egg",
    ".upgrade.",
    "minecraft:purple_harness",
    "minecraft:iron_block",
    "other_world",
    "minecraft:pale_oak_wall_sign",
    "minecraft:ice_plains",
    "C\u00f3digo",
    "JungleButton",
    "Element52",
    "Netherbrick",
    "LongPoison",
    "minecraft:waxed_weathered_copper_door",
    "minecraft:chorus_fruit",
    "minecraft:green_candle",
    "BubbleCoral",
    "WaterBucket",
    "progress",
    "minecraft:diorite_double_slab",
    "Tuff",
    "CutRedSandstone",
    "customizations",
    "minecraft:sea_lantern",
    "hyperbolicTimeChamberLoaded",
    "minecraft:exposed_chiseled_copper",
    "minecraft:water_bucket",
    "Lead",
    "isInside",
    "give_quest",
    "beforeExplosion",
    "colorIndexes",
    "RawIron",
    "minecraft:lapis_lazuli",
    "masteryMultiplier",
    "minecraft:unlit_redstone_torch",
    "PolishedDeepslateStairs",
    "rewardData",
    "CalibratedSculkSensor",
    "TuffStairs",
    "getModifierIds",
    "Ocelot",
    "dbe:yellow_cloud_block",
    "hasTail",
    "getMasterDefinition",
    "kaioken",
    "_quests",
    "dbe:enma_daioh_palace_back",
    "ChemicalHeat",
    "startMatch",
    "minecraft:deepslate_brick_double_slab",
    "minecraft:movement",
    "BrownShulkerBox",
    "minecraft:stone_brick_stairs",
    "Element7",
    "WildArmorTrimSmithingTemplate",
    "WaxedCutCopperSlab",
    "EvokerSpawnEgg",
    "selection",
    "north",
    "currentProgress",
    "blockId",
    "DeadBrainCoralFan",
    "OpenEyeblossom",
    "minecraft:cyan_harness",
    "minecraft:diamond",
    "Crossbow",
    "minecraft:pufferfish",
    "toString",
    "minecraft:netherite_pickaxe",
    "use_training_weight",
    "StrippedOakWood",
    "WaxedCopperChain",
    "CaveVinesHeadWithBerries",
    "minecraft:blindness",
    "minecraft:dark_oak_chest_boat",
    "minecraft:leather_horse_armor",
    "ClosedEyeblossom",
    "minecraft:waxed_cut_copper_slab",
    "dbe:fly_mode",
    "GoldenDandelion",
    "BlueConcretePowder",
    "minecraft:ice",
    "getMasterLocalizationKey",
    "CaveVines",
    "WaxedOxidizedCutCopperSlab",
    "getSkillToggleButtonConfig",
    "WarpedPlanks",
    "transitionSize",
    "mainSagaRestartCount",
    "dispatch",
    "CyanDye",
    "minecraft:netherite_ingot",
    "MusicDiscWait",
    "WaxedCopperDoor",
    "minecraft:polished_blackstone_button",
    "MusicDiscStal",
    "MusicDiscStrad",
    "minecraft:light_gray_carpet",
    "minecraft:iron_ore",
    "minecraft:golden_boots",
    "dbe:is_powered",
    "minecraft:armor_stand",
    "ui.dbe.wishes.title",
    "ui.dbe.skills.title",
    "minecraft:slime",
    "index",
    "grantTrigger",
    "minecraft:element_88",
    "minecraft:quartz",
    "HardBlueStainedGlass",
    "MagentaCandle",
    "cloudsQueueSet",
    "minecraft:spruce_wall_sign",
    "setCurrentValue",
    "Atualiza os atributos e estat\u00edsticas do jogador.",
    "runCommand",
    "place.pink_petals",
    "hasItem",
    "LightGrayDye",
    "minecraft:clock",
    "minecraft:orange_carpet",
    "minecraft:brown_concrete_powder",
    "minecraft:netherite_nautilus_armor",
    "DeadTubeCoralFan",
    "maxLevel",
    "GreenHarness",
    "masterId",
    "CrimsonPressurePlate",
    "Mansion",
    "XpBottle",
    "LongMundane",
    "minecraft:stripped_jungle_log",
    "minecraft:enchanting_table",
    "minecraft:observer",
    "XP_PER_LEVEL",
    "minecraft:guardian",
    "validateCode",
    "PaleOakPlanks",
    "createSphericalHole",
    "applyDefaultFoodEffect",
    "minecraft:element_52",
    "CookedSalmon",
    "SalmonSpawnEgg",
    "Azalea",
    "minecraft:zoglin_spawn_egg",
    "InfestedDeepslate",
    "AcaciaWood",
    "database",
    "SkullBannerPattern",
    "minecraft:gray_wool",
    "defaultSkills",
    "ChiseledDeepslate",
    "BambooStairs",
    "minecraft:stripped_spruce_wood",
    "assign",
    "kiDrain",
    "CopperGolem",
    "OrangeStainedGlassPane",
    "minecraft:deep_ocean",
    "registerDBEEntityData",
    "common.teleport2",
    "minecraft:red_sandstone_double_slab",
    "minecraft:mesa_plateau_mutated",
    "WoodenPressurePlate",
    "unlock_transformation",
    "minecraft:jungle_edge_mutated",
    "_concentrationBar",
    "minecraft:candle_cake",
    "DeadHornCoralBlock",
    "minecraft:dead_horn_coral_fan",
    "CommandBlockMinecart",
    "MangroveFence",
    "DripstoneBlock",
    "FenceGate",
    "enabled",
    "OakSapling",
    "SavannaPlateauMutated",
    "minecraft:white_candle_cake",
    "CocoaBeans",
    "dbe:customization_0",
    "modifiedValue",
    "minecraft:mangrove_wall_sign",
    "registeredForms",
    "BambooDoor",
    "minecraft:jungle_wall_sign",
    "minecraft:slowness",
    "Haste",
    "minecraft:cracked_stone_bricks",
    "CherryFence",
    "bind",
    "EnderPearl",
    "training_points",
    "race",
    "minecraft:friend_pottery_sherd",
    "minecraft:weathered_double_cut_copper_slab",
    "SmoothBasalt",
    "minecraft:ender_pearl",
    "minecraft:honeycomb",
    "dataId",
    "ui.dbe.npcKamiSamaMain.evilText",
    "GlobeBannerPattern",
    "HuskSpawnEgg",
    "minecraft:chorus_plant",
    "minecraft:acacia_door",
    "minecraft:frog_spawn_egg",
    "getPointsToNextLevel",
    "MelonStem",
    "ChainmailHelmet",
    "dbe:switch_to_hover",
    "minecraft:iron_chain",
    "projectileHitEntity",
    "playMusic",
    "BirchFence",
    "minecraft:copper_boots",
    "minecraft:multishot",
    "WhiteTerracotta",
    "minecraft:light_block_11",
    "minecraft:green_concrete_powder",
    "minecraft:smooth_red_sandstone_slab",
    "minecraft:music_disc_pigstep",
    "dialoguesMap",
    "minecraft:cyan_concrete_powder",
    "' n\u00e3o possui 'ki_attack_properties' definidos.",
    "ceil",
    "_statusIndicator",
    "decrementStack",
    "minecraft:tuff_brick_double_slab",
    "MagentaTerracotta",
    "duration",
    "minecraft:waxed_oxidized_copper_trapdoor",
    "resetToMaxValue",
    "ui.dbe.news.title",
    "BubbleCoralFan",
    "minecraft:lever",
    "minecraft:the_end",
    "typeName",
    "DiscFragment5",
    "minecraft:white_candle",
    "dragonBallMap",
    "minecraft:sharpness",
    "LightBlueConcrete",
    "NightVision",
    "minecraft:fire_coral_wall_fan",
    "OakLog",
    "minecraft:cornflower",
    "z_level",
    "hasCode",
    "onTick",
    "moveVehicle",
    "minecraft:light_block_12",
    "minecraft:pumpkin",
    "below",
    "_trainingPoints",
    "minecraft:strong_slowness",
    "minecraft:minecart",
    "transform",
    "minecraft:element_101",
    "afterPlayerInventoryItemChange",
    "minecraft:white_concrete",
    "showHudIcon",
    "minecraft:orange_bundle",
    "melee_damage",
    "SuspiciousSand",
    "GrayStainedGlass",
    "minecraft:red_glazed_terracotta",
    "minecraft:infested_stone",
    "minecraft:repeater",
    "minecraft:nether",
    "minecraft:yellow_candle",
    "disc",
    "startCooldown",
    "Feather",
    "minecraft:horn_coral_wall_fan",
    "LightBlock5",
    "minecraft:spruce_leaves",
    "onScreenDisplay",
    "minecraft:guster_pottery_sherd",
    "AcaciaDoor",
    "colorOverrides",
    "minecraft:iron_axe",
    "minecraft:dark_oak_shelf",
    "lastStrafeTime",
    "noKi",
    "minecraft:banner",
    "RedNetherBrickDoubleSlab",
    "isFused",
    "MesaPlateau",
    "raceTypesCache",
    "priority",
    "PiglinHead",
    "TuffBrickWall",
    "minecraft:dark_oak_double_slab",
    "DiamondOre",
    "minecraft:andesite",
    "dash",
    "afterItemCompleteUse",
    "RedHarness",
    "minecraft:wind_charge",
    "PaleOakDoor",
    "minecraft:deepslate_brick_wall",
    "damageMultiplier",
    "minecraft:silver_glazed_terracotta",
    "PurpurStairs",
    "minecraft:element_66",
    "ColdBeach",
    "minecraft:emerald_ore",
    "minecraft:snout_armor_trim_smithing_template",
    "minecraft:detector_rail",
    "MangroveLog",
    "HardGreenStainedGlassPane",
    "king_kai_planet",
    "minecraft:podzol",
    "minecraft:first_person",
    "variant",
    "minecraft:oxidized_cut_copper_slab",
    "FletchingTable",
    "minecraft:medium_amethyst_bud",
    "BlueCandle",
    "Invisibility",
    "Element64",
    "minecraft:sandstone_slab",
    "CodSpawnEgg",
    "DiamondSpear",
    "BlackstoneDoubleSlab",
    "minecraft:health",
    "minecraft:beetroot_seeds",
    "minecraft:orange_wool",
    "OakSign",
    "WoodenHoe",
    "getDefinedObjectives",
    "sort",
    "toggleMovement",
    "minecraft:cooked_chicken",
    "CreeperHead",
    "minecraft:prismarine_crystals",
    "VillageHero",
    "abs",
    "Hoglin",
    "removeEntityFromRegion",
    "ui.dbe.training.title",
    "dbe:kami_sama",
    "EvocationIllager",
    "minecraft:copper_block",
    "minecraft:conduit",
    "minecraft:bookshelf",
    "moveToward",
    "minecraft:hard_brown_stained_glass",
    "minecraft:crafter",
    "AncientCity",
    "StoneBrickStairs",
    "minecraft:element_38",
    "minecraft:elder_guardian_spawn_egg",
    "minecraft:acacia_log",
    "HardLightGrayStainedGlassPane",
    "typeId",
    "EndBricks",
    "ShulkerBullet",
    "isChunkLoaded",
    "afterEntityDie",
    "BowInfinity",
    "BambooButton",
    "minecraft:light_gray_terracotta",
    "minecraft:melon_block",
    "WarpedFungusOnAStick",
    "minecraft:ruins",
    "GusterPotterySherd",
    "Respiration",
    "Element12",
    "minecraft:ravager_spawn_egg",
    "Bow",
    "Mutton",
    "minecraft:darkness",
    "minecraft:hard_lime_stained_glass_pane",
    "minecraft:diamond_pickaxe",
    "gameRules",
    "distributeAttributes",
    "animation.player.dodge_right_1",
    "minecraft:hard_cyan_stained_glass",
    "minecraft:polished_blackstone_brick_double_slab",
    "DuneArmorTrimSmithingTemplate",
    "minecraft:white_carpet",
    "OxidizedCutCopper",
    "minecraft:structure_void",
    "Element70",
    "Warden",
    "minecraft:vex",
    "minecraft:waxed_copper_bars",
    "HoneycombBlock",
    "minecraft:crying_obsidian",
    "IronBlock",
    "chargeBar",
    "clearTransformations",
    "Element115",
    "Village",
    "minecraft:waxed_lightning_rod",
    "HardYellowStainedGlassPane",
    "minecraft:jungle_fence_gate",
    "minecraft:chipped_anvil",
    "CopperHorseArmor",
    "minecraft:sweet_berries",
    "Element103",
    "minecraft:mangrove_wood",
    "SmoothSandstoneDoubleSlab",
    "registerCommand",
    "PiglinBannerPattern",
    "minecraft:pale_oak_sapling",
    "minecraft:allay_spawn_egg",
    "BirchForestMutated",
    "Element54",
    "TrialChambers",
    "addFixedButtons",
    "onResponse",
    "SpruceLog",
    "CopperTorch",
    "date.minutesAbbreviated1Char",
    "PaleOakHangingSign",
    "masteriesData",
    "minecraft:iron_door",
    "minecraft:damaged_anvil",
    "CopperBars",
    "minecraft:crimson_slab",
    "minecraft:thrown_trident",
    "minecraft:chest_minecart",
    "COOLDOWN_MS",
    "Piston",
    "minecraft:gray_terracotta",
    "SeaPickle",
    "minecraft:weathered_copper_door",
    "minecraft:polished_blackstone_brick_wall",
    "properties",
    "minecraft:smoker",
    "FireCoralBlock",
    "steering",
    "masteryManager",
    "GuardianSpawnEgg",
    "clear @s ",
    "DiamondHorseArmor",
    "clearAllRuns",
    "minecraft:pink_harness",
    "Rail",
    "concentration_training",
    "minecraft:element_65",
    "loadDragonBalls",
    "minecraft:light_block_14",
    "minecraft:granite_wall",
    "minecraft:lime_glazed_terracotta",
    "hyperbolic_time_chamber",
    "ATTRIBUTE_LIMIT",
    "teleportOnFinishId",
    "minecraft:acacia_chest_boat",
    "RabbitStew",
    "minecraft:sandstone_wall",
    "minecraft:deepslate_lapis_ore",
    "minecraft:black_concrete_powder",
    "minecraft:waxed_weathered_copper",
    "CutCopperStairs",
    "spawnOrb",
    "Player",
    "CrackedStoneBricks",
    "place",
    "PackedMud",
    "ui.dbe.npcEnmaDaiohMain.reviveButton",
    "addSkill",
    "FirstPerson",
    "LimeGlazedTerracotta",
    "getActiveQuests",
    "minecraft:deepslate_tile_wall",
    "minecraft:fire_charge",
    "oozaru",
    "minecraft:meadow",
    "removeArea",
    "minecraft:sentry_armor_trim_smithing_template",
    "minecraft:ghast_tear",
    "imul",
    "LimeCandle",
    "minecraft:cobbled_deepslate_double_slab",
    "hasMaster",
    "minecraft:warped_fungus_on_a_stick",
    "minecraft:bamboo_mosaic_slab",
    "minecraft:ominous_bottle",
    "AmethystBlock",
    "GrayCarpet",
    "minecraft:light_blue_terracotta",
    "ChainmailLeggings",
    "minecraft:waxed_copper_grate",
    "minecraft:budding_amethyst",
    "getStats",
    "SavannaMutated",
    "PrismarineBricks",
    "LightGrayHarness",
    "combat.large_hit",
    "setDefinitions",
    "minecraft:projectile",
    "minecraft:respiration",
    "Element78",
    "minecraft:mycelium",
    "PinkTulip",
    "availableTransformationIds",
    "minecraft:lime_harness",
    "SeaLantern",
    "StrippedCherryWood",
    "MesaBryce",
    "TraderLlamaSpawnEgg",
    "LuckOfTheSea",
    "minecraft:chainmail_chestplate",
    "minecraft:nether_wart",
    "minecraft:pink_concrete_powder",
    "HardPurpleStainedGlass",
    "on_damage",
    "PaleOakStairs",
    "propertyIndex",
    "onStart",
    "minecraft:black_stained_glass",
    "minecraft:pink_carpet",
    "Sunset",
    "Lodestone",
    "run",
    "minecraft:warped_hanging_sign",
    "grantWish",
    "minecraft:respawn_anchor",
    "getCatalog",
    "minecraft:dried_kelp",
    "availableIn",
    "CyanShulkerBox",
    "minecraft:element_34",
    "minecraft:jungle_mutated",
    "minecraft:mossy_stone_brick_double_slab",
    "onEntityFallOn",
    "removeTag",
    "minecraft:pink_shulker_box",
    "WolfArmor",
    "minecraft:element_82",
    "PrismarineCrystals",
    "getDialogue",
    "minecraft:polished_deepslate_slab",
    "minecraft:brick_double_slab",
    "minecraft:golden_horse_armor",
    "Element73",
    "Breach",
    "CyanBundle",
    "item.scouter.warn",
    "minecraft:crimson_stairs",
    "minecraft:element_19",
    "minecraft:salmon",
    "setTimeOfDay",
    "minecraft:acacia_standing_sign",
    "HealthBoost",
    "minValue",
    "getTags",
    "minecraft:gray_carpet",
    "LapisLazuli",
    "setRace",
    "minecraft:orange_glazed_terracotta",
    "getTransformationKiDrain",
    "WaxedOxidizedCopperGrate",
    "ki_attack",
    "minecraft:polished_deepslate",
    "minecraft:smooth_basalt",
    "ChainmailBoots",
    "applyModifier",
    "LimeDye",
    "CobbledDeepslateWall",
    "BlueEgg",
    "minecraft:pale_oak_double_slab",
    "Gunpowder",
    "concentrationTraining",
    "regions",
    "taskTypesMap",
    "Strider",
    "minecraft:light_gray_concrete_powder",
    "OxidizedCopperBars",
    "CrimsonForest",
    "reduce",
    "NetheriteLeggings",
    "minecraft:wooden_button",
    "Esta vers\u00e3o de acesso antecipado est\u00e1 expirada",
    "disableAll",
    "minecraft:nautilus_shell",
    "minecraft:black_concrete",
    "DeepslateLapisOre",
    "loadSkills",
    "minecraft:jungle_hills",
    "Stick",
    "hasTag",
    "minecraft:frame",
    "GoldenCarrot",
    "HornCoralFan",
    "Comparator",
    "minecraft:temple",
    "\u00cdndice ou tipo de quest inv\u00e1lido.",
    "minecraft:element_72",
    "Anvil",
    "SculkCatalyst",
    "getSkill",
    "EmeraldBlock",
    "lastMenuId",
    "minecraft:waxed_oxidized_cut_copper_stairs",
    "CandleCake",
    "ultra_instinct",
    "minecraft:villager",
    "Carrot",
    "minecraft:heart_pottery_sherd",
    "minecraft:tube_coral_wall_fan",
    "minecraft:sniffer_egg",
    "remainingAttempts",
    "GlowInkSac",
    "minecraft:lime_terracotta",
    "minecraft:element_0",
    "isMidAir",
    "minecraft:cut_sandstone_slab",
    "gravity_machine:",
    "MossBlock",
    "learn_skill",
    "ChickenSpawnEgg",
    "minecraft:bucket",
    "OxeyeDaisy",
    "getAttackDirection",
    "ChiseledRedSandstone",
    "Dropper",
    "spatialIndex",
    "minecraft:netherite_leggings",
    "afterItemStopUse",
    "IcePlains",
    "minecraft:parrot_spawn_egg",
    "minecraft:pillager",
    "DiamondPickaxe",
    "AcaciaWallSign",
    "minecraft:tropical_fish",
    "minecraft:pale_oak_pressure_plate",
    "BlackGlazedTerracotta",
    "minecraft:oak_shelf",
    "minecraft:ocelot",
    "minecraft:allium",
    "minecraft:horse",
    "minecraft:mud",
    "explodeAttack",
    "dbe:modifier_registry",
    "minecraft:pale_hanging_moss",
    "minecraft:oak_log",
    "checkAndUpdateAttempts",
    "minecraft:cyan_wool",
    "stopIncrease",
    "WeatheredCopperGolemStatue",
    "minecraft:purple_candle_cake",
    "minecraft:hard_gray_stained_glass_pane",
    "DarkoakStandingSign",
    "getEntitiesInRadius",
    "minecraft:spruce_standing_sign",
    "started",
    "CherryChestBoat",
    "minecraft:decorated_pot",
    "minecraft:hard_light_blue_stained_glass",
    "minecraft:element_109",
    "CopperGolemSpawnEgg",
    "minecraft:deepslate_gold_ore",
    "minecraft:stone_hoe",
    "minecraft:andesite_stairs",
    "RabbitHide",
    "getDragonBallAmount",
    "WaxedWeatheredCopperTrapdoor",
    "selectedRaceIndex",
    "tryGuard",
    "PolarBearSpawnEgg",
    "CherryLeaves",
    "minecraft:frost_walker",
    "minecraft:turtle",
    "minecraft:magenta_concrete_powder",
    "LightWeightedPressurePlate",
    "minecraft:light_gray_stained_glass",
    "minecraft:activator_rail",
    "minecraft:warped_sign",
    "minecraft:filled_map",
    "SentryArmorTrimSmithingTemplate",
    "MusicDiscMall",
    "spawnEntity",
    "regenRate",
    "minecraft:purple_concrete_powder",
    "currentTick",
    "minecraft:oxidized_copper",
    "LightBlueGlazedTerracotta",
    "ordered",
    "highScore",
    "floor",
    "minecraft:dark_oak_sign",
    "LightBlueHarness",
    "LodestoneCompass",
    "minecraft:cobbled_deepslate_wall",
    "blue",
    "minecraft:birch_wall_sign",
    "Llama",
    "LightGrayStainedGlassPane",
    "friendly_fist",
    "confirmRaceSelection",
    "onUseOn",
    "HardRedStainedGlass",
    "RedwoodTaigaHillsMutated",
    "PinkGlazedTerracotta",
    "ElementConstructor",
    "minecraft:poisonous_potato",
    "bodyType",
    "WaxedCopperTrapdoor",
    "minecraft:element_42",
    "minecraft:diamond_block",
    "minecraft:light_blue_concrete_powder",
    "minecraft:crimson_door",
    "regionsLoaded",
    "minecraft:exposed_copper_lantern",
    "minecraft:tuff_brick_stairs",
    "minecraft:waxed_exposed_copper_chain",
    "Success",
    "minecraft:farmland",
    "minecraft:beetroot",
    "CrimsonButton",
    "dimensions",
    "minecraft:water",
    "minecraft:writable_book",
    "Sunrise",
    "rideable",
    "unblockInputPermission",
    "minecraft:music_disc_mall",
    "minecraft:strong_swiftness",
    "TurtleMaster",
    "Cocoa",
    "WaxedOxidizedDoubleCutCopperSlab",
    "SpiderEye",
    "minecraft:unpowered_comparator",
    "setPercentage",
    "AcaciaSlab",
    "MangrovePropagule",
    "minecraft:red_carpet",
    "WeatheredCopperTrapdoor",
    "Vine",
    "minecraft:light_gray_dye",
    "minecraft:redwood_taiga_mutated",
    "minecraft:sunflower",
    "health_bar_value",
    "minecraft:warped_button",
    "TurtleScute",
    "shortenNumber",
    "animation.player.dodge_left_2",
    "Drowned",
    "ResinBrickSlab",
    "startTask",
    "BirchLeaves",
    "minecraft:light_blue_concrete",
    "minecraft:music_disc_ward",
    "minecraft:vindicator",
    "CrackedNetherBricks",
    "minecraft:cobbled_deepslate",
    "LongSwiftness",
    "minecraft:hopper",
    "staminaPercent",
    "minecraft:nether_brick_wall",
    "UnderwaterTorch",
    "CowSpawnEgg",
    "BrownConcretePowder",
    "RawGoldBlock",
    "minecraft:dead_tube_coral_block",
    "minecraft:strong_regeneration",
    "fog @s push dbe:fog_world_martial_arts_tournament world_martial_arts_tournament",
    "CherryTrapdoor",
    "entity_exit_region",
    "storeEntity",
    "minecraft:short_dry_grass",
    "Element4",
    "WarpedHangingSign",
    "attributesMap",
    "animation.player.dodge_middle",
    "unlockedTransformationIds",
    "ui.dbe.npcKamiSamaMain.skillsButton",
    "Clay",
    "minecraft:hard_light_gray_stained_glass_pane",
    "tryPlaceDragonBall",
    "minecraft:iron_nautilus_armor",
    "minecraft:mushroom_stem",
    "GrassBlock",
    "minecraft:suspicious_stew",
    "DiamondBlock",
    "minecraft:granite_stairs",
    "Ladder",
    "dbe_alignment_question",
    "Inst\u00e2ncia de DBEPlayer n\u00e3o encontrada para o jogador fornecido.",
    "ui.dbe.quest.restartButton",
    "registerTournament",
    "dragon_evolution",
    "StrippedDarkOakLog",
    "TurtleSpawnEgg",
    "minecraft:gray_bundle",
    "minecraft:yellow_stained_glass_pane",
    "MossyStoneBrickWall",
    "reward.training_points",
    "BlackStainedGlassPane",
    "minecraft:long_weakness",
    "minecraft:savanna_plateau_mutated",
    "matchWinner",
    "AmethystCluster",
    "CherrySapling",
    "spawned_by",
    "minecraft:yellow_glazed_terracotta",
    "minecraft:brown_stained_glass_pane",
    "BeetrootSeeds",
    "minecraft:lime_dye",
    "DeadFireCoralBlock",
    "Peony",
    "minecraft:durability",
    "Healing",
    "NetherGoldOre",
    "RedShulkerBox",
    "minecraft:composter",
    "functionSlotIndex",
    "minecraft:cut_copper",
    "shop.result.inventory_full",
    "minecraft:raiser_armor_trim_smithing_template",
    "\u00a7l\u00a7e-",
    "ui.dbe.npcEnmaDaiohReincarnate.confirmButton",
    "minecraft:flint",
    "handleKi",
    " \u00a78[",
    "minecraft:stone",
    "PolishedAndesiteSlab",
    "FieldMasonedBannerPattern",
    "minecraft:pumpkin_pie",
    "IronGolemSpawnEgg",
    "YellowCandleCake",
    "minecraft:skeleton_skull",
    "minecraft:beef",
    "minecraft:mourner_pottery_sherd",
    "HardBrownStainedGlassPane",
    "ResinClump",
    "JungleEdge",
    "minecraft:element_76",
    "getAllTransformations",
    "ui.dbe.npcKorinMain.senzuBeanButton",
    "WaxedCopperGrate",
    "ui.dbe.bigNextButton",
    "Spear",
    "minecraft:white_shulker_box",
    "tournamentOptions",
    "Flint",
    "dbe:weight",
    "minecraft:mushroom_island",
    "SnifferEgg",
    "minecraft:sculk_catalyst",
    "fade",
    "minecraft:wildflowers",
    "onTickEvent",
    "minecraft:hard_red_stained_glass",
    "minecraft:glass",
    "minecraft:heavy_core",
    "SalmonBucket",
    "HardGreenStainedGlass",
    "MushroomStew",
    "minecraft:spruce_log",
    "teleport",
    "minecraft:pink_dye",
    "minecraft:shipwreck",
    "minecraft:rotten_flesh",
    "setOptionValue",
    "minecraft:jungle_button",
    "CreeperBannerPattern",
    "minecraft:deepslate_coal_ore",
    "Fortress",
    "minecraft:pearlescent_froglight",
    "AcaciaHangingSign",
    "battlePowerInTransition",
    "_chargeBar",
    "PitcherCrop",
    "minecraft:sugar_cane",
    "beforeEntityRemove",
    "master.none",
    "dbe:",
    "minecraft:gravel",
    "BambooWallSign",
    "findClosestBiome",
    "GoldenBoots",
    "shopData",
    "minecraft:warped_door",
    "minecraft:comparator",
    "MinerPotterySherd",
    "tournaments",
    "skill.",
    "isMoving",
    "minecraft:copper_golem",
    "minecraft:birch_forest_mutated",
    "HardOrangeStainedGlassPane",
    "minecraft:chiseled_polished_blackstone",
    "ui.upgrade",
    "PumpkinStem",
    "minecraft:dragon_breath",
    "Slowness",
    "IronOre",
    "Harming",
    "setRotation",
    "DioriteWall",
    "raceIndex",
    "minecraft:birch_planks",
    "minecraft:slime_ball",
    "WaxedExposedCopperGrate",
    "minecraft:deadbush",
    "ui.dbe.learnSkills.title",
    "WaxedExposedCutCopperStairs",
    "getDynamicProperty",
    "minecraft:mud_brick_double_slab",
    "Lutem! (",
    "minecraft:repeating_command_block",
    "listInfo",
    "clamp",
    "StonecutterBlock",
    "minecraft:gray_stained_glass",
    "Adventure",
    "minecraft:lit_blast_furnace",
    "Element0",
    "minecraft:bamboo_sign",
    "minecraft:music_disc_precipice",
    "getTime",
    "minecraft:element_60",
    "MesaPlateauStoneMutated",
    "message.noKi.warning",
    "GrayTerracotta",
    "Paper",
    "minecraft:yellow_candle_cake",
    "AxolotlSpawnEgg",
    "TideArmorTrimSmithingTemplate",
    "MiningFatigue",
    "barFrame",
    "minecraft:horn_coral",
    "minecraft:glowstone_dust",
    "PlentyPotterySherd",
    "earlyAccessType",
    "WaxedChiseledCopper",
    "PurpleStainedGlass",
    "minecraft:knockback",
    "DeepslateTileStairs",
    "minecraft:hard_blue_stained_glass_pane",
    "isKiAttack",
    "Midnight",
    "remove",
    "DarkOakPressurePlate",
    "_value",
    "minecraft:compass",
    "isPetrificationExpired",
    "minecraft:clay",
    "hasTypeFamily",
    "generateQueuedClouds",
    "minecraft:soul_soil",
    "TaigaHills",
    "localizationKey",
    "minecraft:jungle_fence",
    "minecraft:wither_skeleton",
    "minecraft:green_dye",
    "JungleHangingSign",
    "Zoglin",
    "String",
    "minecraft:element_constructor",
    "minecraft:yellow_terracotta",
    "MusicDiscWard",
    "minecraft:saturation",
    "JungleDoor",
    "minecraft:element_4",
    "Web",
    "Failure",
    "BrickDoubleSlab",
    "WaxedWeatheredCutCopperStairs",
    "WarpedHyphae",
    "dbe_",
    "Dolphin",
    "level",
    "beforeOnPlayerPlace",
    "music.game.other_world_theme",
    "cubicInterpolate",
    "minecraft:light_blue_glazed_terracotta",
    "DeadBrainCoral",
    "tasks",
    "Poppy",
    "Lure",
    "minecraft:wooden_shovel",
    "NetheriteBlock",
    "minecraft:tropical_fish_spawn_egg",
    "onValueChanged",
    "isOozaru",
    "minecraft:normal_stone_slab",
    "LeatherChestplate",
    "minecraft:happy_ghast_spawn_egg",
    "minecraft:element_71",
    "minecraft:stone_stairs",
    "CookedChicken",
    "Crafter",
    "minecraft:material_reducer",
    "PinkConcrete",
    "minecraft:zombie_villager_spawn_egg",
    "12858XwCSxc",
    "minecraft:element_58",
    "minecraft:cherry_trapdoor",
    "getComponent",
    "wind_charge.burst",
    "lastJump",
    "DriedGhast",
    "generateSkillMenu",
    "minecraft:blackstone_slab",
    "onIncrease",
    "minecraft:waxed_exposed_copper_trapdoor",
    "minecraft:stony_peaks",
    "SpruceTrapdoor",
    "minecraft:command_block_minecart",
    "minecraft:raw_gold",
    "LeatherHorseArmor",
    "AcaciaStairs",
    "minecraft:prismarine_brick_double_slab",
    "OrangeStainedGlass",
    "minecraft:lab_table",
    "HardLightGrayStainedGlass",
    "minecraft:cave_vines_body_with_berries",
    "valueId",
    "minecraft:waxed_copper_lantern",
    "minecraft:stone_bricks",
    "BambooJungle",
    "getImpactedBlocks",
    "skills",
    "Axolotl",
    "questId",
    "CyanConcretePowder",
    "chunkOrigin",
    "minecraft:golden_sword",
    "FireflyBush",
    "masteryOptions",
    "completeObjective",
    "TrialSpawner",
    "shop.result.insufficient_zeni",
    "Beach",
    "MangroveHangingSign",
    "minecraft:reeds",
    "Element80",
    "minecraft:calcite",
    "updateNameTag",
    "DarkOakSapling",
    "minecraft:parched",
    "BrownDye",
    "DeadTubeCoral",
    "placed",
    "PinkWool",
    "updateDirection",
    "JungleWood",
    "minecraft:white_tulip",
    "WritableBook",
    "setCooldown",
    "minecraft:exposed_lightning_rod",
    "minecraft:beach",
    "applyGuardEffects",
    "RuinedPortal",
    "points",
    "MagentaStainedGlass",
    "rewardAmount",
    "PurpleConcretePowder",
    "getDamageReduction",
    "tryDamageHeldItem",
    "minecraft:pale_oak_planks",
    "MagentaHarness",
    "setDefaultColor",
    "minecraft:spruce_door",
    "generateCustomizationData",
    "minecraft:element_43",
    "DiamondBoots",
    "textures/ui/icon_lock",
    "minecraft:bamboo_raft",
    "getLevel",
    "minecraft:element_117",
    "minecraft:brown_harness",
    "minecraft:plains",
    "CyanCandle",
    "training",
    "BrownGlazedTerracotta",
    "PolishedTuffDoubleSlab",
    "ExposedCopperGolemStatue",
    "minecraft:waxed_oxidized_lightning_rod",
    "RecoveryCompass",
    "dbe:color_1",
    "common.ki_blast",
    "minecraft:brick_block",
    "Turtle",
    "minecraft:mob_spawner",
    "entries",
    "minecraft:red_nether_brick",
    "HardLightBlueStainedGlassPane",
    "CopperSpear",
    "minecraft:lime_wool",
    "minecraft:colored_torch_blue",
    "minecraft:hard_yellow_stained_glass_pane",
    "minecraft:leather_boots",
    "minecraft:stronghold",
    "minecraft:globe_banner_pattern",
    "PurpleShulkerBox",
    "above",
    "minecraft:chiseled_bookshelf",
    "OxidizedCutCopperStairs",
    "ui.dbe.functions.tailModeButton",
    "minecraft:pale_oak_standing_sign",
    "minecraft:double_cut_copper_slab",
    "getDragonBall",
    "minecraft:spruce_pressure_plate",
    "WaxedWeatheredCopperGrate",
    "minecraft:element_96",
    "ShortDryGrass",
    "getTeleportLocation",
    "minecraft:gray_glazed_terracotta",
    "PolishedDeepslate",
    "BaneOfArthropods",
    "entityTypeId",
    "getTimeOfDay",
    "minecraft:element_91",
    "Clock",
    "minecraft:cherry_shelf",
    "saiyan",
    "BrickStairs",
    "BirchHangingSign",
    "CopperGolemStatue",
    "TuffBrickStairs",
    "dbe:setup",
    "minecraft:vine",
    "setKnockoutState",
    "dbe:enma_daioh",
    "minecraft:smite",
    "initializeTransformations",
    "minecraft:leather_leggings",
    "DiamondNautilusArmor",
    "EndermanSpawnEgg",
    "minecraft:element_85",
    "sensors",
    "StoneBrickSlab",
    "PaleOakLog",
    "OakDoubleSlab",
    "HoneyBottle",
    "isFlying",
    "minecraft:netherite_spear",
    "BakedPotato",
    " air [] destroy",
    "getNearbyBlocks",
    "WarpedFenceGate",
    "_stamina",
    "addTransformation",
    "minecraft:breeze_wind_charge_projectile",
    "minecraft:muddy_mangrove_roots",
    "Night",
    "RedwoodTaigaMutated",
    "Ice",
    "minecraft:piercing",
    "LightBlueStainedGlass",
    "PolishedBlackstoneBrickWall",
    "minecraft:jungle_pressure_plate",
    "Bowl",
    "Jukebox",
    "minecraft:wolf_armor",
    "quest_list",
    "minecraft:element_35",
    "Deadbush",
    "PoisonousPotato",
    "BlueShulkerBox",
    "AzaleaLeavesFlowered",
    "addToQueue",
    "ExposedCopperDoor",
    "minecraft:type_family",
    "minecraft:oxeye_daisy",
    "minecraft:endermite",
    "Remove habilidades.",
    "defaultScale",
    "Element60",
    "DeadBubbleCoralBlock",
    "minecraft:polished_blackstone_brick_slab",
    "Guardian",
    "minecraft:dead_fire_coral_fan",
    "message.level.up",
    "Binding",
    "dbe:region",
    "minecraft:mule",
    "SnifferSpawnEgg",
    "initialize",
    "DeepLukewarmOcean",
    "Porkchop",
    "minecraft:grass_block",
    "NotForPlayer",
    "setPermutation",
    "value",
    "Unknown",
    "dexterity",
    "WarpedDoor",
    "Bush",
    "StoneBricks",
    "CrimsonHyphae",
    "applyModifiers",
    "minecraft:squid_spawn_egg",
    "Element107",
    "YellowConcrete",
    "objectiveData",
    "getAttackOffset",
    "BoltArmorTrimSmithingTemplate",
    "combatBehaviorManager",
    "minecraft:mossy_cobblestone_double_slab",
    "minecraft:ladder",
    "OxidizedCopperLantern",
    "WaxedCopperLantern",
    "DonkeySpawnEgg",
    "WaxedOxidizedCopperGolemStatue",
    "minecraft:powered_comparator",
    "startup",
    "minecraft:heart_of_the_sea",
    "minecraft:crimson_double_slab",
    "setBody",
    "minecraft:element_78",
    "updateIcon",
    "getNearbyKiAttacks",
    "minecraft:glow_berries",
    "NormalStoneStairs",
    "minecraft:sugar",
    "Element66",
    "MudBrickSlab",
    "minecraft:fire_resistance",
    "PlayerSelector",
    "collect_item",
    "RedTulip",
    "Diamond",
    "minecraft:chiseled_nether_bricks",
    "GreenGlazedTerracotta",
    "aura_properties",
    "Element21",
    "dbe:angel_staff",
    "CryingObsidian",
    "OrangeConcretePowder",
    "getInstance",
    "OxidizedLightningRod",
    "dbe:change_part",
    "Spectator",
    "Lantern",
    "minecraft:stone_beach",
    "minecraft:music_disc_lava_chicken",
    "PolishedDioriteSlab",
    "minecraft:spruce_trapdoor",
    "stamina_bar_frame",
    "minecraft:ancient_debris",
    "frontLeft",
    "hasComponent",
    "WarpedStairs",
    "CutSandstone",
    "minecraft:iron_sword",
    "minecraft:jungle_sign",
    "minecraft:camel_husk",
    "384ALMlNP",
    "CrimsonTrapdoor",
    "MusicDiscPigstep",
    "setDefaultKiColor",
    "chargeSpeed",
    "base",
    "minecraft:darkoak_wall_sign",
    "HardPinkStainedGlassPane",
    "sourceAnimation",
    "minecraft:resistance",
    "while_active",
    "updateBattlePower",
    "minecraft:lodestone",
    "modifiersMap",
    "minecraft:instant_damage",
    "minecraft:wheat",
    "MossyCobblestoneSlab",
    "minecraft:element_14",
    "LimeConcretePowder",
    "Wildflowers",
    "Sand",
    "dbe:setvalue",
    "minecraft:waxed_copper_chest",
    "itemData",
    "QuartzPillar",
    "QuartzBricks",
    "getMovementVector",
    "GrayStainedGlassPane",
    "minecraft:tuff_brick_slab",
    "Breeze",
    "solariscore:age_bit",
    "Target",
    "fusionName",
    "PurpleCandleCake",
    "getCooldowns",
    "minecraft:element_12",
    "metamoran",
    "hasKiDetectorEquipped",
    "dodge",
    "minecraft:chest",
    "StrongTurtleMaster",
    "isSneaking",
    "Element92",
    "red",
    "minecraft:forest",
    "minecraft:prismarine_slab",
    "minecraft:fixed_boom",
    "BlackTerracotta",
    "SmallDripleafBlock",
    "minecraft:red_terracotta",
    "minecraft:dripstone_caves",
    "PurpurPillar",
    "SoulFire",
    "minigame.concentration.text",
    "PolishedDeepslateDoubleSlab",
    "getOptionValue",
    "MudBrickDoubleSlab",
    "concentration_bar",
    "minecraft:tall_dry_grass",
    "Element50",
    "GRAVITY_MACHINE",
    "minecraft:polished_diorite_slab",
    "generateCloud",
    "minecraft:hard_glass",
    "minecraft:bee_spawn_egg",
    "body",
    "minecraft:golden_hoe",
    "onMineBlock",
    "itemStopUse",
    "WoodenPickaxe",
    "isEnabled",
    "minecraft:stone_brick_wall",
    "minecraft:crimson_fence_gate",
    "minecraft:golden_shovel",
    "YellowTerracotta",
    "dbe:potara_earring",
    "SkeletonSpawnEgg",
    "forEachFilledSlot",
    "DeepslateCoalOre",
    "dbe:is_petrified",
    "EnderDragon",
    "getTopRegionAt",
    "MudBrickStairs",
    "InfestedStoneBricks",
    "PaleOakSapling",
    "target",
    "HardLightBlueStainedGlass",
    "minecraft:closed_eyeblossom",
    "Head",
    "minecraft:cooked_porkchop",
    "minecraft:bolt_armor_trim_smithing_template",
    "StrongStrength",
    "requiredProgress",
    "minecraft:candle",
    "minecraft:barrel",
    "SculkVein",
    "minecraft:spruce_button",
    ".transformation.",
    "minecraft:long_turtle_master",
    "minecraft:brain_coral_fan",
    "getTransformationById",
    "message.learn.success",
    "WaxedWeatheredCopperChain",
    "LapisOre",
    "minecraft:guardian_spawn_egg",
    "playAnimation",
    "SheafPotterySherd",
    "saveClaimedCodes",
    "minecraft:horn_coral_block",
    "minecraft:glass_bottle",
    "tail",
    "combo",
    "MegaTaiga",
    "minecraft:cave_vines_head_with_berries",
    "applyMasteryScaling",
    "ZombieVillagerV2",
    "StonePickaxe",
    "Punch",
    "minecraft:vault",
    "minecraft:loom",
    "untransform",
    "XpOrb",
    "minecraft:element_57",
    "minecraft:snow_layer",
    "registerActionForm",
    "Element106",
    "OxidizedCopperTrapdoor",
    "minecraft:bamboo_chest_raft",
    "CookedCod",
    "Hell",
    "minecraft:squid",
    "minecraft:chainmail_helmet",
    "CobblestoneDoubleSlab",
    "generateId",
    "teleportToSpawnPoint",
    "minecraft:waxed_exposed_copper_golem_statue",
    "minecraft:soul_speed",
    "dbe:is_knocked_out",
    "minecraft:sheaf_pottery_sherd",
    "PolishedTuffSlab",
    "Lilac",
    "minecraft:dead_fire_coral_wall_fan",
    "GlowBerries",
    "minecraft:cold_ocean",
    "minecraft:copper_golem_statue",
    "SmoothRedSandstoneSlab",
    "QuartzDoubleSlab",
    "minecraft:lit_redstone_lamp",
    "minecraft:element_2",
    "overridableByLegendary",
    "Element90",
    "Element25",
    "LimeTerracotta",
    "minecraft:weathered_copper_bulb",
    "minecraft:end_stone_brick_double_slab",
    "WitherSpawnEgg",
    "TubeCoral",
    "NetherWart",
    "minecraft:waxed_oxidized_copper_bars",
    "minecraft:spore_blossom",
    "addEntityToRegion",
    "minecraft:hard_magenta_stained_glass_pane",
    "minecraft:exposed_copper",
    "isInCooldown",
    "minecraft:red_shulker_box",
    "MagentaConcretePowder",
    "minecraft:camel_husk_spawn_egg",
    "IronNautilusArmor",
    "MagentaCandleCake",
    "Element56",
    "minecraft:glistering_melon_slice",
    "updateMotorSound",
    "DeadBrainCoralWallFan",
    "buttons",
    "getSkillsByType",
    "ChorusFlower",
    "minecraft:warped_double_slab",
    "subtitlesQueueMap",
    "addMastery",
    "PurpurBlock",
    "minecraft:bane_of_arthropods",
    "minecraft:impaling",
    "setFuel",
    "shootAttack",
    "setValue",
    "hasGender",
    "minecraft:azalea_leaves_flowered",
    "GreenConcretePowder",
    "participants",
    "Element81",
    "DiamondAxe",
    "decreaseKi",
    "minecraft:ice_mountains",
    "EndStoneBrickSlab",
    "minecraft:waxed_copper_trapdoor",
    "PolishedBlackstoneBrickStairs",
    "BambooPressurePlate",
    "minecraft:gray_concrete_powder",
    "minecraft:cobblestone",
    "minecraft:food",
    "minecraft:blaze_powder",
    "minecraft:cherry_hanging_sign",
    "getAttackVelocity",
    "minecraft:clay_ball",
    "gender",
    "minecraft:birch_log",
    "GreenShulkerBox",
    "minecraft:bone_block",
    "minecraft:light_gray_wool",
    "DeepslateBrickDoubleSlab",
    "FishingRod",
    "minecraft:creaking_spawn_egg",
    "setItem",
    "Define cores espec\u00edficas (aura, cabelo, etc.).",
    "minecraft:light_block_0",
    "Falha ao transferir:",
    "MangroveButton",
    "West",
    "7352142ojfYZP",
    "BrownStainedGlassPane",
    "ui.dbe.selectRace.title",
    "rotateY",
    "SandstoneDoubleSlab",
    "minecraft:carrot_on_a_stick",
    "PurpleCandle",
    "HeavyCore",
    "HorseSpawnEgg",
    "WheatSeeds",
    "minecraft:power",
    "JungleSlab",
    "isLoadingAttack",
    "showDialog",
    "PolishedBlackstoneBrickSlab",
    "minecraft:",
    "Element20",
    "WindChargeProjectile",
    "stopCharge",
    "trySpread",
    "afterProjectileHitEntity",
    "kiSenseLevel",
    "BrickSlab",
    "StrongRegeneration",
    "dbe:bucket_medical_liquid",
    "NautilusShell",
    "listRewards",
    "createFromWorld",
    "ChiseledNetherBricks",
    "minecraft:torch",
    "setRegionAsync",
    "minecraft:hopper_minecart",
    "ui.dbe.skills.text",
    "CherryPressurePlate",
    "minecraft:pale_oak_fence_gate",
    "minecraft:amethyst_shard",
    "minecraft:white_glazed_terracotta",
    "ExposedCopperTrapdoor",
    "Element79",
    "dbe:removeskill",
    "decimals",
    "Mule",
    "theEnd",
    "NetherStar",
    "BambooMosaicDoubleSlab",
    "minecraft:open_eyeblossom",
    "ArmadilloSpawnEgg",
    "skill",
    "minecraft:ghast_spawn_egg",
    "LongRegeneration",
    "equals",
    "minecraft:resin_bricks",
    "Dandelion",
    "quest.reward.z_points",
    "random.pop",
    "minecraft:blue_wool",
    "SmoothQuartzDoubleSlab",
    "quests",
    "minecraft:snowy_slopes",
  ];
  a = function () {
    return Mz;
  };
  return a();
}
var iE = 0xf,
  iF = 0xa,
  iG = {
    "minecraft:coal": 0x1,
    "minecraft:charcoal": 0x1,
    "minecraft:coal_block": 0x9,
    "minecraft:lava_bucket": 0xf,
  },
  iH = class {
    static [lI(0xd00)](kM, kN) {
      const IW = lI;
      (kM[IW(0x16c)](IW(0x3d9), kN), kM[IW(0xf02)](IW(0xa3e), kN));
      for (let kO of kM[IW(0x400)]({
        "location": kN,
        "maxDistance": 0x8,
      }))
        aM[IW(0xaba)](kO, 0.005, 0x1, !0x0);
    }
    static [lI(0xd61)](kM) {
      return Number(
        kM["permutation"][
          "getState"
        ]("dbe:fuel"),
      );
    }
    static [lI(0x1616)](kM) {
      const IX = lI;
      return Number(kM[IX(0x422)][IX(0x8f6)](IX(0x1005))) + 0x1;
    }
    static [lI(0x3a9)](kM) {
      const IY = lI;
      let kN = kM[IY(0x5f5)]();
      return IY(0x1450) + JSON[IY(0x918)](kN);
    }
    static [lI(0xe91)](kM) {
      return iG[kM] ?? 0x0;
    }
    static [lI(0x1710)](kM) {
      const IZ = lI;
      return kM[IZ(0x422)]["getState"](IZ(0x1252));
    }
    static [lI(0x1780)](kM, kN) {
      const J0 = lI;
      let kO = Math["min"](kN, iE);
      kM[J0(0x1689)](
        kM[J0(0x422)]["withState"](J0(0xdae), kO),
      );
    }
    static [lI(0x545)](kM, kN) {
      const J1 = lI;
      let kO = Math["min"](kN, iF);
      kM[J1(0x1689)](
        kM["permutation"][J1(0x617)](
          J1(0x1005),
          kO,
        ),
      );
    }
    static [lI(0x1066)](kM, kN) {
      const J2 = lI;
      kM[J2(0x422)][J2(0x8f6)](
        "dbe:is_powered",
      ) !== kN &&
        (kM[J2(0x1689)](
          kM["permutation"][J2(0x617)](
            "dbe:is_powered",
            kN,
          ),
        ),
        this[J2(0x562)](kM),
        kN
          ? kM[J2(0x102a)][J2(0x16c)](
              "beacon.activate",
              kM[J2(0x430)],
            )
          : kM[J2(0x102a)]["playSound"](
              "beacon.deactivate",
              kM[J2(0x430)],
            ));
    }
    static [lI(0xf7c)](kM, kN) {
      const J3 = lI;
      let kO = this[J3(0x1616)](kN),
        kQ = this[J3(0xd61)](kN),
        kR = new iD();
      (kR[J3(0x415)](J3(0xd38)),
        kR["body"]({
          "translate":
            "ui.dbe.gravityMachine.text",
          "with": [
            kQ + "
",
            kO + " x " + iz[J3(0x1706)][J3(0x5af)] + "

",
          ],
        }));
      for (let kS = 0x0; kS < 0xa; kS++)
        kR["button"]("x" + (kS + 0x1));
      kR["show"](kM)[J3(0x3a4)]((kT) => {
        const J4 = J3;
        if (kT[J4(0x1227)] !== void 0x0) {
          let kV = kT[J4(0x1227)],
            kW = kO;
          (this[J4(0x545)](kN, kV),
            this["showMenu"](kM, kN));
          let kY = kN[J4(0x638)]();
          (kN[J4(0x102a)][J4(0x16c)](J4(0x1564), kY),
            kW !== kV && this[J4(0x562)](kN));
        }
      });
    }
    static ["tryConsumeSlotItemAsFuel"](
      kM,
      kN,
    ) {
      const J5 = lI;
      let kO = kN[J5(0x5c6)]();
      if (!kO) return !0x1;
      let kQ = this[J5(0xd61)](kM);
      if (kQ >= iE) return !0x1;
      let kR = this[J5(0xe91)](kO[J5(0x1350)]);
      return !kR || kQ + kR > iE
        ? !0x1
        : (this["setFuel"](kM, kQ + kR),
          kM[J5(0x102a)][J5(0x16c)](
            "respawn_anchor.charge",
            kM[J5(0x638)](),
          ),
          kO[J5(0x1350)] === J5(0x11e0)
            ? kN[J5(0x179e)](new iB(J5(0x1454)))
            : kN[J5(0x17f9)] === 0x1
              ? kN["setItem"](void 0x0)
              : kN["amount"]--,
          !0x0);
    }
    static [lI(0x562)](kM) {
      const J6 = lI;
      let kN =
        this[
          "getGravityMachineId"
        ](kM);
      if (this[J6(0x1710)](kM)) {
        let kO = cN(kM[J6(0x102a)]),
          kQ = kM[J6(0x5f5)](),
          { x: kR, y: kS, z: kT } = kQ;
        kO[J6(0x17c2)]({
          "id": kN,
          "density":
            iz[J6(0x1706)]["DENSITY"] *
            this[J6(0x1616)](kM),
          "dimensionId":
            kM[J6(0x102a)]["id"],
          "pos1": new l(kR - 0x8, kS, kT - 0x8),
          "pos2": new l(kR + 0x8, kS + 0x10, kT + 0x8),
          "allowQuests": !0x1,
        });
      } else cN(kM[J6(0x102a)])[J6(0x1596)](kN);
    }
  },
  iI = class {
    constructor() {
      const J7 = lI;
      ((this[J7(0x2f1)] = this[J7(0x2f1)][J7(0x12ab)](this)),
        (this[J7(0x251)] = this[J7(0x251)][J7(0x12ab)](this)),
        (this[J7(0x12e5)] = this[J7(0x12e5)]["bind"](this)));
    }
    ["onTick"]({ block: kM, dimension: kN }) {
      const J8 = lI;
      let kO = kM[J8(0x422)][J8(0x8f6)](J8(0x1252)),
        kQ = iH[J8(0xd61)](kM);
      if (iC[J8(0x1493)] % 0x8 === 0x0) {
        let kR = kM[J8(0xead)](new l(0x0, 0x1, 0x0)),
          kS =
            kR &&
            kR[J8(0x1350)] === J8(0x14dc) &&
            kR["permutation"][J8(0x8f6)](
              J8(0x18bd),
            ) === 0x0;
        if (kQ < iE && kS) {
          let kT = kR[J8(0x15cf)](J8(0x1b9))?.[J8(0x733)];
          if (kT)
            for (let kV = 0x0; kV < kT[J8(0x7d6)]; kV++) {
              let kW = kT["getSlot"](kV);
              if (iH[J8(0xc4e)](kM, kW)) break;
            }
        }
      }
      if (kO) {
        let kY = kM[J8(0x5f5)](),
          kZ = Math[J8(0x1498)](0xc8 / iH[J8(0x1616)](kM)),
          l0 = iH[J8(0x3a9)](kM);
        (kQ || iH[J8(0x1066)](kM, !0x1),
          iC[J8(0x1493)] % kZ === 0x0 && iH[J8(0x1780)](kM, kQ - 0x1),
          iC[J8(0x1493)] % 0x14 === 0x0 &&
            iH[
              "applyRegionEffects"
            ](kN, kY),
          iC[J8(0xbc4)](() => {
            const J9 = J8;
            kM[J9(0x1350)] !== J9(0x359) && cN(kN)[J9(0x1596)](l0);
          }, 0x1));
      }
    }
    [lI(0x2f1)]({ block: kM, player: kN }) {
      const Jb = lI;
      if (kN && !kN[Jb(0x16f3)]) {
        let kO = kN?.[Jb(0x15cf)](
          "minecraft:equippable",
        );
        if (kO) {
          let kQ = kO[Jb(0xd0d)](iA["Mainhand"]);
          if (iH[Jb(0xc4e)](kM, kQ)) return;
        }
        iH["showMenu"](kN, kM);
      }
    }
    [lI(0x251)]({ block: kM, powerLevel: kN }) {
      const Jc = lI;
      let kO = iH[Jc(0x1710)](kM),
        kQ = iH[Jc(0xd61)](kM);
      (!kO && kN && kQ && iH[Jc(0x1066)](kM, !0x0),
        kO && !kN && iH[Jc(0x1066)](kM, !0x1));
    }
  };
(bH["on"](lI(0x360), ({ entity: kM, region: kN }) => {
  const Jf = lI;
  kN["id"][Jf(0xea6)](Jf(0x1450)) && fy(kM)?.[Jf(0x183f)][Jf(0x377)]();
}),
  bH["on"](lI(0x14e7), ({ entity: kM, region: kN }) => {
    const Jg = lI;
    kN["id"][Jg(0xea6)](Jg(0x1450)) &&
      fy(kM)?.["attributes"][
        "updateStats"
      ]();
  }),
  bF[lI(0x253)]([
    lI(0x1839),
    lI(0xb31),
    "solariscore:grass",
    lI(0x8d8),
    "solariscore:particle_emitter",
    "solariscore:sapling",
  ]),
  ik[lI(0xfa7)][lI(0x16a0)][lI(0xd60)](({ blockComponentRegistry: kM }) => {
    const Jh = lI;
    (kM[
      "registerCustomComponent"
    ](Jh(0x16ba), new iq()),
      kM[
        "registerCustomComponent"
      ](Jh(0x54b), new iy()),
      kM[Jh(0x29c)](
        "dbe:gravity_machine",
        new iI(),
      ));
  }));
import { modifiers_data as iJ } from "./data/modifiers_data.js";
import { skills_data as iK } from "./data/skills_data.js";
import {
  CommandPermissionLevel as iL,
  CustomCommandParamType as iM,
  CustomCommandStatus as iN,
  EntityTypes as iO,
  Player as iP,
  system as iQ,
  world as iR,
} from "@minecraft/server";
import {
  Player as iS,
  system as iT,
} from "@minecraft/server";
import { system as iU } from "@minecraft/server";
var iV = class {
  constructor(kM, kN) {
    const Jj = lI;
    ((this[Jj(0x6b0)] = kM), (this[Jj(0x45a)] = kN));
  }
  [lI(0x88b)];
  [lI(0x1059)];
  async [lI(0x121e)]() {
    const Jk = lI;
    this[Jk(0x6b0)][Jk(0xf18)]++;
    let kM = this[Jk(0x45a)][0x0],
      kN = this[Jk(0x45a)][0x1];
    (this[Jk(0x6b0)]["sendMessage"](
      Jk(0x1165) +
        this[Jk(0x6b0)]["round"] +
        Jk(0x686) +
        kM[Jk(0x6c0)] +
        Jk(0xe73) +
        kN[Jk(0x6c0)] +
        ", preparem-se!",
    ),
      await iU["waitTicks"](0x12c));
    try {
      (this[Jk(0x6b0)][Jk(0xd77)](
        Jk(0x1575) +
          kM[Jk(0x6c0)] +
          Jk(0xe73) +
          kN["name"] +
          ")",
      ),
        kM["entity"][Jk(0x1543)](this[Jk(0x6b0)][Jk(0x726)]),
        kN[Jk(0xf95)]["teleport"](
          this[Jk(0x6b0)][
            "opponentTwoSpawnLocation"
          ],
        ),
        kM[
          "recoverConstitution"
        ](),
        kN[Jk(0xee5)]());
    } catch {}
    for (;;) {
      if (!kM["isAlive"]) {
        ((this[Jk(0x88b)] = kM),
          this["matchWinner"](kN));
        break;
      }
      if (!kN[Jk(0x5c3)]) {
        ((this[Jk(0x88b)] = kN), this[Jk(0x1508)](kM));
        break;
      }
      await iU["waitTicks"](0x14);
    }
    return this;
  }
  [lI(0x1508)](kM) {
    const Jm = lI;
    ((this[Jm(0x1059)] = kM),
      kM["entity"][Jm(0x651)] &&
        (this[Jm(0x6b0)][Jm(0xd77)](kM[Jm(0x6c0)] + Jm(0x4b1)),
        kM["entity"]["teleport"](
          this[Jm(0x6b0)][Jm(0xd8d)],
        )));
  }
};
import { Player as iW } from "@minecraft/server";
var iX = class {
  constructor(kM) {
    const Jp = lI;
    ((this[Jp(0xf95)] = kM),
      (this[Jp(0x6c0)] =
        kM instanceof iW
          ? kM["name"]
          : kM[Jp(0x9f3)] || aR[Jp(0x57a)](kM[Jp(0x1350)])));
  }
  [lI(0x6c0)];
  get [lI(0x5c3)]() {
    const Jq = lI;
    return !!(
      this[Jq(0xf95)][Jq(0x651)] &&
      this["entity"][Jq(0x15cf)](Jq(0x1332))?.[Jq(0x105f)]
    );
  }
  [lI(0xee5)]() {
    const Ju = lI;
    if (this[Ju(0xf95)]["isValid"]) {
      let kM = fy(this[Ju(0xf95)]);
      kM && kM[Ju(0xee5)]();
    }
  }
};
function iY(kM) {
  return (kM & (kM - 0x1)) === 0x0 && kM >= 0x2;
}
async function iZ(kM) {
  const Jv = lI;
  if (kM instanceof iS) {
    if (!kM[Jv(0x651)]) return;
    (kM[Jv(0x1261)](Jv(0x7cf)),
      kM[Jv(0x16c)](Jv(0x1121)),
      await iT["waitTicks"](0x190),
      kM["playMusic"](Jv(0x3c9), {
        "fade": 0x2,
        "loop": !0x0,
      }));
  }
}
var j0 = class {
    constructor(kM) {
      const Jw = lI;
      this[Jw(0x1533)] = kM;
    }
    [lI(0x1786)] = [];
    [lI(0xf18)] = 0x0;
    get [lI(0x726)]() {
      return this[
        "tournamentOptions"
      ][
        "opponentOneSpawnLocation"
      ];
    }
    get [lI(0xc10)]() {
      const Jx = lI;
      return this[Jx(0x1533)][Jx(0xc10)];
    }
    get ["spectatorSpawn"]() {
      const Jy = lI;
      return this[Jy(0x1533)][Jy(0xd8d)];
    }
    [lI(0x67a)](kM) {
      const Jz = lI;
      this[Jz(0x1786)][Jz(0xfef)](new iX(kM));
    }
    async [lI(0xc1d)]() {
      const JA = lI;
      let kM = [];
      for (
        let kN = 0x0;
        kN < this[JA(0x1786)]["length"];
        kN += 0x2
      ) {
        let kO = await new iV(this, [
          this[JA(0x1786)][kN],
          this["participants"][kN + 0x1],
        ])[JA(0x121e)]();
        kM["push"](kO);
      }
      return kM;
    }
    [lI(0x9ca)](kM) {
      const JB = lI;
      this[JB(0xd77)]("\u00a7a" + kM[JB(0x6c0)] + JB(0x2d5));
    }
    [lI(0x66f)](kM) {
      const JC = lI;
      for (let kN of this[JC(0x1786)]) kN[JC(0xf95)][JC(0x651)] && kM(kN);
    }
    [lI(0xd77)](kM) {
      this[
        "runInAllParticipants"
      ](({ entity: kN }) => {
        const JD = d;
        kN instanceof iS &&
          (kN[JD(0xd77)](
            "\u00a78[\u00a7l!\u00a7r\u00a78] \u00a7r\u00a7a" +
              kM,
          ),
          kN[JD(0x16c)](JD(0x17da)));
      });
    }
    [lI(0x49d)](kM) {
      const JE = lI;
      ((this[JE(0x1786)] = []), kM[JE(0xcde)]((kN) => this[JE(0x67a)](kN)));
    }
    async [lI(0x963)]() {
      const JF = lI;
      let kM =
        this["participants"][JF(0x6e9)];
      if (!iY(kM)) {
        console[JF(0x1095)](
          JF(0x214) +
            kM +
            " n\u00e3o \u00e9 v\u00e1lido.",
        );
        return;
      }
      (this[
        "runInAllParticipants"
      ](({ entity: kQ }) => iZ(kQ)),
        await iT[JF(0xc8e)](0x64));
      let kN = await this[JF(0xc1d)]();
      for (; kN[JF(0x6e9)] > 0x1; ) {
        let kQ = [];
        for (let kR = 0x0; kR < kN[JF(0x6e9)]; kR += 0x2) {
          let kS = kN[kR][JF(0x1059)],
            kT = kN[kR + 0x1][JF(0x1059)];
          if (kS && kT) {
            let kV = await new iV(this, [kS, kT])[JF(0x121e)]();
            kQ[JF(0xfef)](kV);
          }
        }
        kN = kQ;
      }
      let kO = kN[0x0][JF(0x1059)];
      kO &&
        this[
          "finishTournament"
        ](kO);
    }
  },
  j1 = class {
    [lI(0x155d)] = new Map();
    [lI(0xcce)](kM) {
      const JG = lI;
      return this[JG(0x155d)][JG(0x2f2)](kM);
    }
    [lI(0x14fd)](kM) {
      const JH = lI;
      this["tournaments"][JH(0x184f)](
        kM["id"],
      ) || this[JH(0x155d)][JH(0xa01)](kM["id"], new j0(kM));
    }
  },
  j2 = new j1(),
  j3 = eN[lI(0xee6)]()
    [lI(0x1ab)]((kM) => {
      const JI = lI;
      let kN = kM[JI(0x1842)]();
      return kN ? kN[JI(0x3a6)] : [];
    })
    [lI(0x186b)]((kM) => (typeof kM == lI(0xc85) ? kM : kM["id"]));
iQ[lI(0xfa7)]["startup"][lI(0xd60)](
  ({ customCommandRegistry: kM }) => {
    const JJ = lI;
    (kM[JJ(0x835)](JJ(0x1180), c4[JJ(0x5a1)]()),
      kM[JJ(0x835)](JJ(0x1fa), ["*", ...eW]),
      kM["registerEnum"](JJ(0xd40), [
        JJ(0x6e0),
        JJ(0x20f),
        "ki",
        JJ(0x1738),
      ]),
      kM[JJ(0x835)](
        "dbe:customId",
        fL["getAllOptionIds"](),
      ),
      kM["registerEnum"](
        "dbe:modifier",
        iJ[JJ(0x186b)](({ id: kN }) => kN),
      ),
      kM[JJ(0x835)](JJ(0x11a3), [
        "*",
        ...cA["getAllQuestData"]()[
          JJ(0x186b)
        ](({ id: kN }) => kN),
      ]),
      kM["registerEnum"](
        JJ(0x30d),
        eN[JJ(0xee6)]()[JJ(0x186b)](({ id: kN }) => kN),
      ),
      kM["registerEnum"](JJ(0x1681), [
        "otherworld",
        JJ(0x65b),
      ]),
      kM[JJ(0x835)](JJ(0xc54), ["*", ...iK[JJ(0x186b)](({ id: kN }) => kN)]),
      kM[JJ(0x835)](JJ(0xd8e), j3),
      kM[JJ(0x835)]("dbe:value", [
        JJ(0x1007),
        JJ(0x702),
        JJ(0x12ad),
        JJ(0x8b0),
        JJ(0x12e3),
      ]),
      j5(kM));
  },
);
function j4(kM, kN) {
  const JK = lI;
  iQ[JK(0x13f2)](() => {
    const JL = JK;
    cO["getAllRegions"]()
      [JL(0x485)](({ id: kO }) => kO === kN)
      ?.[JL(0x8d7)](kM);
  });
}
function j5(kM) {
  const JM = lI;
  (kM[JM(0x1381)](
    {
      "name": JM(0x17f0),
      "description": "",
      "permissionLevel":
        iL["GameDirectors"],
      "mandatoryParameters":
        [
          {
            "name": JM(0x102a),
            "type": iM[JM(0x15a6)],
          },
          { "name": JM(0x969), "type": iM[JM(0x54a)] },
        ],
    },
    (kN, kO, kQ) => {
      const JN = JM;
      let kR = iR[JN(0x41e)](kO),
        kS = iO[JN(0xee6)]()[JN(0xc5e)]((kY) =>
          kY["id"]["startsWith"](
            JN(0x1554),
          ),
        ),
        kT = 0x2,
        kV = 0x0,
        kW = kQ;
      return (
        iQ[JN(0x13f2)](() => {
          const JO = JN;
          for (let kY of kS) {
            try {
              let kZ = kR["spawnEntity"](
                kY["id"],
                kW,
              );
              fy(kZ)
                ?.[JO(0x183f)][JO(0x4e0)](JO(0x1810))
                ?.[JO(0x1782)](0x98967f);
            } catch {}
            ((kV += kT),
              (kW["x"] += kT),
              kV >= 0x10 &&
                ((kW["x"] -= kV), (kW["z"] += kT), (kV = 0x0)));
          }
        }),
        { "status": iN[JN(0x14b3)] }
      );
    },
  ),
    kM["registerCommand"](
      {
        "name": JM(0x480),
        "description":
          "Use para adicionar novas miss\u00f5es.",
        "permissionLevel":
          iL["GameDirectors"],
        "mandatoryParameters":
          [
            {
              "name": "dbe:quest",
              "type": iM[JM(0x1f4)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": JM(0xb46),
              "type": iM[JM(0x16ad)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ) => {
        const JP = JM;
        let kR = kQ ?? (kN ? [kN] : []);
        for (let kS of kR) {
          if (!(kS instanceof iP)) continue;
          let { quests: kT } = gk(kS);
          if (kO === "*") {
            for (let { id: kV } of cA[JP(0x258)]()) kT[JP(0x57c)](kV);
          } else kT[JP(0x57c)](kO);
        }
        return { "status": iN[JP(0x14b3)] };
      },
    ),
    kM[JM(0x1381)](
      {
        "name": "dbe:data",
        "description": JM(0xbc2),
        "permissionLevel":
          iL["GameDirectors"],
        "optionalParameters":
          [
            {
              "name": JM(0xb46),
              "type": iM[JM(0x56c)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO) => (
        kN instanceof iP &&
          iQ[JM(0x13f2)](() => {
            const JQ = JM;
            if (kO)
              for (let kQ of kO) {
                let kR = fy(kQ);
                if (kR) {
                  let { data: kS } = kR;
                  kN[JQ(0xd77)](
                    (kQ instanceof iP ? kQ[JQ(0x6c0)] : kQ["id"]) +
                      JQ(0x5d7) +
                      JSON[JQ(0x918)](kS[JQ(0x1842)](), null, "  "),
                  );
                }
              }
            else {
              let kT = fy(kN);
              if (kT) {
                let { data: kV } = kT;
                kN[JQ(0xd77)](
                  "\u00a7a" +
                    JSON[JQ(0x918)](kV[JQ(0x1842)](), null, "  "),
                );
              }
            }
          }),
        { "status": iN[JM(0x14b3)] }
      ),
    ),
    kM[JM(0x1381)](
      {
        "name": JM(0xe06),
        "description": JM(0xf0f),
        "permissionLevel":
          iL[JM(0xd55)],
        "mandatoryParameters":
          [
            {
              "name": JM(0xc54),
              "type": iM["Enum"],
            },
          ],
        "optionalParameters":
          [
            {
              "name": JM(0x15b4),
              "type": iM["Integer"],
            },
            {
              "name": JM(0xb46),
              "type": iM[JM(0x16ad)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ, kR) => {
        const JR = JM;
        let kS = kR ?? (kN ? [kN] : []);
        for (let kT of kS) {
          if (!(kT instanceof iP)) continue;
          let { skills: kV } = gk(kT);
          if (kO === "*")
            for (let { id: kW } of iK) {
              let kY = kV[JR(0x6ff)](kW);
              kQ && kY?.[JR(0x545)](kQ);
            }
          else {
            let kZ = kV[JR(0x6ff)](kO);
            kQ && kZ?.[JR(0x545)](kQ);
          }
        }
        return {
          "status": iN["Success"],
        };
      },
    ),
    kM[JM(0x1381)](
      {
        "name": JM(0xc3f),
        "cheatsRequired": !0x1,
        "description": JM(0x64a),
        "permissionLevel":
          iL[JM(0x30f)],
        "mandatoryParameters":
          [
            {
              "name": JM(0x11ca),
              "type": iM[JM(0x15a6)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": JM(0x193c),
              "type": iM[JM(0x16ad)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ) => (
        iQ[JM(0x13f2)](() => {
          const JS = JM;
          let kR = kQ ?? (kN ? [kN] : []);
          for (let kS of kR)
            kS instanceof iP &&
              gk(kS)["redeem"][JS(0x644)](kO);
        }),
        { "status": iN["Success"] }
      ),
    ),
    kM[JM(0x1381)](
      {
        "name": JM(0x17cb),
        "description": JM(0x1678),
        "permissionLevel":
          iL["GameDirectors"],
        "mandatoryParameters":
          [
            {
              "name": JM(0xc54),
              "type": iM[JM(0x1f4)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": JM(0xb46),
              "type": iM[JM(0x16ad)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ) => (
        iQ[JM(0x13f2)](() => {
          const JT = JM;
          let kR = kQ ?? (kN ? [kN] : []);
          for (let kS of kR) {
            if (!(kS instanceof iP)) continue;
            let { skills: kT } = gk(kS);
            if (kO === "*") {
              for (let { id: kV } of iK) kT[JT(0x6a1)](kV);
            } else kT[JT(0x6a1)](kO);
          }
        }),
        { "status": iN[JM(0x14b3)] }
      ),
    ),
    kM[JM(0x1381)](
      {
        "name": JM(0x1681),
        "description": JM(0xefb),
        "permissionLevel":
          iL[JM(0xd55)],
        "mandatoryParameters":
          [
            {
              "name": "dbe:region",
              "type": iM[JM(0x1f4)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": "victim",
              "type":
                iM["EntitySelector"],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ) => {
        const JU = JM;
        let kR = kQ ?? (kN ? [kN] : []);
        for (let kS of kR) j4(kS, kO);
        return { "status": iN[JU(0x14b3)] };
      },
    ),
    kM[JM(0x1381)](
      {
        "name": JM(0xed2),
        "description":
          "Remove modificadores.",
        "permissionLevel":
          iL["GameDirectors"],
        "mandatoryParameters":
          [
            {
              "name": JM(0x77f),
              "type": iM[JM(0x1f4)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": JM(0xb46),
              "type": iM[JM(0x16ad)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ) => {
        const JV = JM;
        let kR = kQ ?? (kN ? [kN] : []);
        for (let kS of kR) {
          if (!(kS instanceof iP)) continue;
          let { attributes: kT } = gk(kS);
          kT[JV(0x10f4)][
            "removeModifier"
          ](kO);
        }
        return { "status": iN[JV(0x14b3)] };
      },
    ),
    kM[JM(0x1381)](
      {
        "name": JM(0xb05),
        "description": JM(0xab2),
        "permissionLevel":
          iL[JM(0xd55)],
        "optionalParameters":
          [
            {
              "name": "player",
              "type": iM[JM(0x16ad)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO) => {
        const JW = JM;
        let kQ = kO ?? (kN ? [kN] : []);
        for (let kR of kQ) kR instanceof iP && gk(kR)["reset"]();
        return { "status": iN[JW(0x14b3)] };
      },
    ),
    kM["registerCommand"](
      {
        "name":
          "dbe:setattribute",
        "description": JM(0x18a),
        "permissionLevel":
          iL[JM(0xd55)],
        "mandatoryParameters":
          [
            {
              "name": JM(0x1fa),
              "type": iM["Enum"],
            },
            {
              "name": "value",
              "type": iM[JM(0x587)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": JM(0xb46),
              "type": iM[JM(0x16ad)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ, kR) => {
        const JX = JM;
        let kS = kR ?? (kN ? [kN] : []);
        for (let kT of kS) {
          if (!(kT instanceof iP)) continue;
          let { attributes: kV } = gk(kT);
          if (kO === "*") {
            for (let kW of eW)
              kV["getAttribute"](kW)?.[
                JX(0x1782)
              ](kQ);
          } else kV[JX(0x4e0)](kO)?.[JX(0x1782)](kQ);
        }
        return { "status": iN[JX(0x14b3)] };
      },
    ),
    kM["registerCommand"](
      {
        "name": JM(0x3fc),
        "description": JM(0x179f),
        "permissionLevel":
          iL[JM(0xd55)],
        "mandatoryParameters":
          [
            {
              "name": JM(0xd40),
              "type": iM[JM(0x1f4)],
            },
            {
              "name": JM(0x16f5),
              "type": iM[JM(0x587)],
            },
            {
              "name": JM(0xa7d),
              "type": iM[JM(0x587)],
            },
            {
              "name": "blue",
              "type": iM["Integer"],
            },
          ],
        "optionalParameters":
          [
            {
              "name": "victim",
              "type": iM[JM(0x56c)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ, kR, kS, kT) => {
        const JY = JM;
        let kV = kT ?? (kN ? [kN] : []);
        for (let kW of kV) {
          let kY = fy(kW);
          if (kY) {
            let { colors: kZ, ki: l0 } = kY;
            (kZ[JY(0x160f)](
              kO,
              aH[JY(0xcdb)]({
                "red": kQ,
                "green": kR,
                "blue": kS,
              }),
            ),
              l0[
                "updateAuraColor"
              ]());
          }
        }
        return { "status": iN[JY(0x14b3)] };
      },
    ),
    kM[JM(0x1381)](
      {
        "name":
          "dbe:setcustom",
        "description":
          "Define customiza\u00e7\u00f5es de um ou mais jogadores",
        "permissionLevel":
          iL[JM(0xd55)],
        "mandatoryParameters":
          [
            {
              "name":
                "dbe:customId",
              "type": iM[JM(0x1f4)],
            },
            {
              "name": JM(0x1257),
              "type": iM[JM(0x587)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": "victim",
              "type": iM[JM(0x16ad)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ, kR) => (
        iQ["run"](() => {
          const JZ = JM;
          let kS = kR ?? (kN ? [kN] : []);
          for (let kT of kS)
            kT instanceof iP && gk(kT)[JZ(0x1027)][JZ(0x1547)](kO, kQ);
        }),
        { "status": iN[JM(0x14b3)] }
      ),
    ),
    kM[JM(0x1381)](
      {
        "name": JM(0xf8e),
        "description":
          "Define modificadores.",
        "permissionLevel":
          iL["GameDirectors"],
        "mandatoryParameters":
          [
            {
              "name": JM(0x77f),
              "type": iM["Enum"],
            },
          ],
        "optionalParameters":
          [
            {
              "name": JM(0xb46),
              "type": iM[JM(0x16ad)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ) => {
        const K0 = JM;
        let kR = kQ ?? (kN ? [kN] : []);
        for (let kS of kR) {
          if (!(kS instanceof iP)) continue;
          let { attributes: kT } = gk(kS);
          kT[K0(0x10f4)][K0(0xc6d)](kO);
        }
        return { "status": iN[K0(0x14b3)] };
      },
    ),
    kM[JM(0x1381)](
      {
        "name": JM(0x189),
        "description": JM(0xde7),
        "permissionLevel":
          iL[JM(0xd55)],
        "mandatoryParameters":
          [
            {
              "name": JM(0x30d),
              "type": iM[JM(0x1f4)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": JM(0xb46),
              "type": iM[JM(0x16ad)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ) => (
        iQ["run"](() => {
          const K1 = JM;
          let kR = kQ ?? (kN ? [kN] : []);
          for (let kS of kR) kS instanceof iP && gk(kS)[K1(0x1415)](kO);
        }),
        { "status": iN[JM(0x14b3)] }
      ),
    ),
    kM[JM(0x1381)](
      {
        "name": JM(0x16df),
        "description": JM(0x1024),
        "permissionLevel":
          iL["GameDirectors"],
        "mandatoryParameters":
          [
            {
              "name": JM(0x502),
              "type": iM["Enum"],
            },
            {
              "name": JM(0x168a),
              "type": iM[JM(0x587)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": JM(0x193c),
              "type":
                iM["PlayerSelector"],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ, kR) => {
        const K2 = JM;
        let kS = kR ?? (kN ? [kN] : []),
          kT = iN[K2(0x15ae)];
        for (let kV of kS) {
          if (!(kV instanceof iP)) continue;
          let kW = gk(kV);
          switch (kO) {
            case K2(0x1007):
              (kW[K2(0x1007)][
                "setAlignment"
              ](kQ),
                (kT = iN[K2(0x14b3)]));
              break;
            case K2(0x702):
              let { masteries: kY, transformations: kZ } = kW;
              (kY[K2(0xac1)](kZ[K2(0xf93)]["id"])?.[K2(0x14c4)](kQ),
                (kT = iN["Success"]));
              break;
            case K2(0x12ad):
              (kW[K2(0xcca)]["setCurrent"](kQ),
                (kT = iN[K2(0x14b3)]));
              break;
            case K2(0x8b0):
              (kW[K2(0x8b0)]["setValue"](kQ),
                (kT = iN[K2(0x14b3)]));
              break;
            case K2(0x12e3):
              (kW[K2(0x9a0)][K2(0x545)](kQ),
                (kT = iN["Success"]));
              break;
          }
        }
        return { "status": kT };
      },
    ),
    kM[JM(0x1381)](
      {
        "name": "dbe:showform",
        "description": JM(0x384),
        "permissionLevel":
          iL[JM(0xd55)],
        "mandatoryParameters":
          [
            {
              "name": JM(0x1180),
              "type": iM[JM(0x1f4)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": "victim",
              "type": iM[JM(0x16ad)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ) => (
        iQ[JM(0x13f2)](() => {
          let kR = kQ ?? (kN ? [kN] : []);
          for (let kS of kR)
            kS instanceof iP &&
              c4["displayForm"](kS, kO);
        }),
        { "status": iN[JM(0x14b3)] }
      ),
    ),
    kM[JM(0x1381)](
      {
        "name": JM(0x9a5),
        "description": "",
        "permissionLevel":
          iL[JM(0xd55)],
        "mandatoryParameters":
          [
            {
              "name": JM(0x6a6),
              "type": iM[JM(0x15a6)],
            },
            {
              "name": JM(0x1786),
              "type":
                iM["EntitySelector"],
            },
          ],
      },
      (kN, kO, kQ) => {
        const K3 = JM;
        let kR = j2[K3(0xcce)](kO);
        return (
          kR && (kR[K3(0x49d)](kQ), iQ[K3(0x13f2)](() => kR[K3(0x963)]())),
          { "status": iN[K3(0x14b3)] }
        );
      },
    ),
    kM[JM(0x1381)](
      {
        "name": JM(0x4e3),
        "description": JM(0x1041),
        "permissionLevel":
          iL[JM(0xd55)],
        "mandatoryParameters":
          [
            {
              "name": JM(0xd8e),
              "type": iM[JM(0x1f4)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": JM(0xb46),
              "type":
                iM["EntitySelector"],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ) => (
        iQ[JM(0x13f2)](() => {
          const K4 = JM;
          let kR = kQ ?? (kN ? [kN] : []);
          for (let kS of kR) {
            let kT = fy(kS);
            kT &&
              kT[K4(0x3a6)]
                [
                  "getTransformationById"
                ](kO)
                ?.[K4(0x12ed)]();
          }
        }),
        { "status": iN[JM(0x14b3)] }
      ),
    ),
    kM[JM(0x1381)](
      {
        "name":
          "dbe:worlddata",
        "description": JM(0xe48),
        "permissionLevel":
          iL[JM(0xd55)],
      },
      ({ sourceEntity: kN }) => (
        iQ[JM(0x13f2)](() => {
          const K5 = JM;
          let kO = bB(iR, K5(0x14fe));
          kN instanceof iP &&
            kN[K5(0xd77)](
              K5(0xd6b) +
                JSON["stringify"](
                  kO[K5(0x1842)](),
                  null,
                  "  ",
                ),
            );
        }),
        { "status": iN[JM(0x14b3)] }
      ),
    ),
    kM[JM(0x1381)](
      {
        "name":
          "dbe:updatestats",
        "cheatsRequired": !0x1,
        "description": JM(0x1260),
        "permissionLevel":
          iL[JM(0x30f)],
      },
      ({ sourceEntity: kN }) => (
        kN && fy(kN)?.["attributes"][JM(0x377)](),
        { "status": iN["Success"] }
      ),
    ));
}
import { dialogues_data as j6 } from "./data/dialogues_data.js";
import { system as j7 } from "@minecraft/server";
import { system as j8 } from "@minecraft/server";
(hA["registerDialogue"]({
  "id": lI(0xa73),
  "npcId": lI(0x164d),
  "title":
    "ui.dbe.npcEnmaDaioh.title",
  "body": [
    {
      "text":
        "ui.dbe.npcEnmaDaiohMain.evilText",
      "requirements": {
        "alignment": [lI(0xc9d)],
      },
    },
    {
      "text": lI(0x885),
      "requirements": {
        "alignment": [lI(0xb52)],
      },
    },
    {
      "text": lI(0x1e4),
      "requirements": {
        "alignment": [lI(0x4bf)],
      },
    },
  ],
  "buttons": [
    {
      "buttonText": lI(0x13bb),
      "onClick": async (kM) => {
        const K6 = lI;
        let kN = gk(kM);
        (await kN[K6(0xd9c)]()?.[K6(0xe9d)](),
          kN[K6(0x1750)](),
          kM[K6(0x36a)](K6(0xabe), !0x1));
      },
    },
    {
      "buttonText":
        "ui.dbe.npcEnmaDaiohMain.reincarnateButton",
      "nextDialogue": lI(0xf94),
    },
  ],
  "subMenus": [
    {
      "id": lI(0xf94),
      "title": lI(0x809),
      "body": lI(0x670),
      "backButtonDialogue":
        "enma_daioh_main_menu",
      "buttons": [
        {
          "buttonText": lI(0x151c),
          "onClick": async (kM) => {
            const K7 = lI;
            let kN = gk(kM);
            (await kN[
              "getCurrentFusion"
            ]()?.[K7(0xe9d)](),
              kN[K7(0x15e7)][K7(0x75e)](),
              kN[K7(0x1750)](),
              j8[K7(0xbc4)](() => {
                const K8 = K7;
                (kN["reset"](), c4[K8(0xa28)](kM, K8(0x10fb)));
              }, 0x14));
          },
        },
      ],
    },
  ],
}),
  hA["registerDialogue"]({
    "id": lI(0x874),
    "npcId": lI(0x1342),
    "title": lI(0x575),
    "body": [
      {
        "text": lI(0x12b5),
        "requirements": {
          "alignment": [lI(0xc9d)],
        },
      },
      {
        "text": lI(0x3e5),
        "requirements": {
          "alignment": [lI(0xb52)],
        },
      },
      {
        "text": lI(0x1908),
        "requirements": {
          "alignment": [lI(0x4bf)],
        },
      },
    ],
    "buttons": [
      {
        "buttonText": lI(0x11b6),
        "nextDialogue": lI(0x2b9),
        "requirements": {
          "alignment": [lI(0x4bf), lI(0xb52)],
          "modifiers": [lI(0xc0d)],
          "race": lI(0x1645),
        },
      },
      {
        "buttonText": lI(0x14ef),
        "nextDialogue": lI(0x3d3),
        "requirements": {
          "alignment": [lI(0x4bf), lI(0xb52)],
        },
      },
    ],
    "subMenus": [
      {
        "id": lI(0x2b9),
        "title": lI(0x575),
        "body": lI(0x31b),
        "backButtonDialogue":
          lI(0x874),
        "buttons": [
          {
            "buttonText": lI(0x794),
            "onClick": (kM) => {
              const K9 = lI;
              gk(kM)[K9(0xa4c)](!0x0);
            },
          },
        ],
      },
      {
        "id":
          "kami_sama_skills",
        "backButtonDialogue":
          "kami_sama_main_menu",
        "type": lI(0x15e7),
      },
    ],
  }));
import {
  ItemStack,
  system,
  world,
  EntityTypes,
  ItemTypes,
  EquipmentSlot,
  BlockVolume,
  Player,
} from "@minecraft/server";

// --- CONFIGURAÇÃO DE NPC E DIÁLOGOS ---
hA.registerNpc({
  id: "dbe:korin",
  npcId: "korin",
  title: "Mestre Korin",
  body: [
    {
      text: "ui.dbe.npcKorinMain.evilText",
      requirements: { alignment: ["evil"] },
    },
    {
      text: "Fale com ele para obter missões.",
      requirements: { hasQuests: ["dbe:senzu_bean_daily"] },
    },
    {
      text: "ui.dbe.npcKorinMain.neutralText",
      requirements: { alignment: ["neutral"] },
    },
    { text: "Olá, guerreiro Z!", requirements: { alignment: ["good"] } },
  ],
  addQuest: {
    questId: "dbe:senzu_bean_daily",
    requirements: { alignment: ["good", "neutral"] },
  },
  buttons: [
    {
      buttonText: "Pegar Semente dos Deuses",
      requirements: {
        alignment: ["good", "neutral"],
        completedQuests: ["dbe:senzu_bean_daily"],
      },
      onClick: (player) => {
        let { cooldowns } = getDbePlayer(player);
        if (cooldowns.has("senzu_bean_daily")) {
          player.sendMessage({ translate: "Você já pegou sua semente hoje!" });
        } else {
          let item = new ItemStack("dbe:senzu_bean");
          player.getComponent("minecraft:inventory")?.container?.addItem(item);
          cooldowns.setCooldown("senzu_bean_daily", 1440000); // Exemplo de CD
        }
      },
    },
    {
      buttonText: "Treinar",
      requirements: { completedQuests: ["dbe:senzu_bean_daily"] },
      onClick: (player) => {
        let { alignment } = getDbePlayer(player);
        let alignType = alignment.get();
        let item =
          alignType === "evil"
            ? new ItemStack("dbe:dark_purity")
            : new ItemStack("dbe:holy_water");
        player.getComponent("minecraft:inventory")?.container?.addItem(item);
      },
    },
  ],
});

// --- REGISTRO DE COMPONENTES DE ITENS ---
system.beforeEvents.itemComponentRegistry.subscribe(
  ({ itemComponentRegistry }) => {
    // Registra comportamentos para itens específicos
    itemComponentRegistry.registerCustomComponent(
      "dbe:bansho_fan",
      new BanshoFanBehavior(),
    );
    itemComponentRegistry.registerCustomComponent(
      "dbe:flying_nimbus",
      new FlyingNimbusBehavior(),
    );
    itemComponentRegistry.registerCustomComponent(
      "dbe:weighted_gear",
      new EquipmentBehavior(),
    );
  },
);

// --- CLASSES DE COMPORTAMENTO ---

// Comportamento da Nuvem Voadora (Flying Nimbus)
function spawnNimbus(player, color) {
  let viewDir = player.getViewDirection();
  let nimbus = player.dimension.spawnEntity(
    "dbe:flying_nimbus",
    player.location,
    {
      spawnEvent: color === "black" ? "dbe:black_flying_nimbus" : undefined,
    },
  );
  nimbus.getComponent("minecraft:rideable")?.addRider(player);
  nimbus.setRotation(viewDir);
  nimbus.applyImpulse(viewDir);
}

class FlyingNimbusBehavior {
  onUse({ source }, { params }) {
    if (source instanceof Player) {
      spawnNimbus(source, params.color);
    }
  }
}

// Comportamento de Troca de Equipamento
class EquipmentBehavior {
  onUse({ source, itemStack }) {
    let equippable = source.getComponent("minecraft:equippable");
    if (equippable) {
      let headSlot = equippable.getSlot(EquipmentSlot.Head);
      let chestSlot = equippable.getSlot(EquipmentSlot.Chest);
      // Lógica de troca de itens de armadura
      headSlot.setItem(chestSlot.getItem());
      chestSlot.setItem(itemStack);
      source.dimension.playSound("random.equip", source.location);
    }
  }
}

// --- SISTEMA DE VOAR (FLIGHT SYSTEM) ---
class FlightController extends MovementBase {
  constructor(player, data) {
    super(player, data);
    this.jumpState = { lastJump: false, jumpCount: 0 };
  }

  onTick() {
    if (!(this.dbePlayer instanceof DbePlayer)) return;
    let { attributes, entity, ki, transformations } = this.dbePlayer;

    if (this.isActive) {
      // Lógica de consumo de Ki e movimento no ar
      if (entity.isSneaking || ki.currentValue <= 0) {
        this.disable();
        return;
      }

      let moveVec = entity.inputInfo.getMovementVector();
      let speed = attributes.get("fly_speed")?.value ?? 1;

      entity.applyImpulse({
        x: moveVec.x * speed,
        y: entity.isSneaking ? -0.2 : 0.05,
        z: moveVec.z * speed,
      });

      if (system.currentTick % 4 === 0) {
        entity.addEffect("slow_falling", 1, {
          amplifier: 1,
          showParticles: false,
        });
      }
    } else {
      // Lógica para ativar voo com pulo duplo
      if (this.checkDoubleJump() && ki.currentValue > 0) {
        this.enable();
      }
    }
  }

  checkDoubleJump() {
    let { isJumping, isOnGround } = this.dbePlayer.entity;
    if (isOnGround) this.jumpState.jumpCount = 0;

    if (isJumping && !this.jumpState.lastJump) {
      this.jumpState.jumpCount++;
      this.jumpState.lastJump = true;
      if (this.jumpState.jumpCount === 2) return true;
    } else if (!isJumping) {
      this.jumpState.lastJump = false;
    }
    return false;
  }
}

// --- TELEPORTE E DIMENSÕES (Sala do Tempo, Planeta Kai) ---
world.afterEvents.entityHitEntity.subscribe(({ entity, hitEntity }) => {
  if (hitEntity.id === "dbe:hyperbolic_exit_door" && entity instanceof Player) {
    // Teleporta para o Overworld
    let overworld = world.getDimension("overworld");
    overworld.spawnEntity("dbe:teleport_effect", entity.location);
    entity.teleport(new Vector3(0, 64, 0), { dimension: overworld });
  }
});

// --- CÓDIGOS DE RESGATE (REDEEM CODES) ---
registerCode({
  codeId: "DBE2026",
  onActivate: (player) => {
    // Dá itens ao jogador
    giveItems(player, "DBE2026", {
      "dbe:z_sword": 1,
      "dbe:scouter": 1,
      "dbe:senzu_bean": 16,
      "dbe:cooked_dinosaur_meat": 64,
    });
    player.sendMessage("Código ativado com sucesso!");
  },
});
import { skills_data } from "./data/skills_data.js";
import { tournaments_data } from "./data/tournaments_data.js";
import { system } from "@minecraft/server";

// Classe de Habilidade Baseada em Dados
class Skill extends SkillBase {
  constructor(id, name, type, data) {
    super(id, name, type, data);

    // Busca os dados da habilidade no banco de dados local
    let skillEntry = skills_data.find((skill) => skill.id === this.id);

    // Verifica se a habilidade existe e se o tipo é 'skill'
    if (!skillEntry || skillEntry.type !== "skill") {
      throw new Error("Skill '" + this.id + "' not found or invalid type.");
    }

    this.data = skillEntry;
  }

  // Getter para o dano base da habilidade
  get baseDamage() {
    return this.data.baseDamage ?? 0;
  }
}

// Função de Registro de Habilidades e Técnicas
function registerSkills() {
  // Registro manual de técnicas específicas
  skillRegistry.register("kamehameha", KamehamehaClass);
  skillRegistry.register("final_flash", FinalFlashClass);
  skillRegistry.register("kaioken", KaiokenClass);
  skillRegistry.register("spirit_bomb", SpiritBombClass);
  skillRegistry.register("ultra_instinct", UltraInstinctClass);

  // Registro automático das demais habilidades vindas dos dados
  for (let skill of skillList) {
    if (!skillRegistry.has(skill.id)) {
      switch (skill.type) {
        case "ki_attack":
          skillRegistry.register(skill.id, KiAttackClass);
          break;
        case "skill":
          skillRegistry.register(skill.id, Skill);
          break;
        default:
          skillRegistry.register(skill.id, DefaultSkillClass);
          break;
      }
    }
  }
}

// Inicializa registros
registerSkills();

// Inicializa Torneios
function initTournaments() {
  for (let tournament of tournaments_data) {
    tournamentManager.add(tournament);
  }
}
initTournaments();

// Registros de comunicação com o sistema (Database/Registry)
var dialogues = [],
  npcData = [],
  modifiers = [],
  quests = [],
  systems = [];

system.run(() => {
  system.sendScriptEvent("dbe:dialogue_registry", JSON.stringify(dialogues));
  system.sendScriptEvent("dbe:npc_registry", JSON.stringify(npcData));
  system.sendScriptEvent("dbe:modifier_registry", JSON.stringify(modifiers));
  system.sendScriptEvent("dbe:quest_registry", JSON.stringify(quests));
  system.sendScriptEvent("dbe:system_registry", JSON.stringify(systems));
});

// Listener de eventos (Ex: Interação com itens ou blocos)
world.afterEvents.itemUse.subscribe((event) => {
  if (event.itemStack?.typeId === "dbe:scouter") {
    let { dimension, location } = event.source;

    system.run(() => {
      // Lógica para spawnar ou executar efeito visual do Scouter
      dimension.spawnParticle("dbe:scouter_particle", {
        x: location.x,
        y: location.y + 12,
        z: location.z,
      });
    });
  }
});
