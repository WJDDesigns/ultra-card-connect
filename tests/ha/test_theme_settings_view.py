"""The theme settings view: global theme plus Liquid Glass light settings."""

from __future__ import annotations

import pytest
from homeassistant.setup import async_setup_component

from custom_components.ultra_card_pro_cloud import UltraCardThemeSettingsView

URL = "/api/ultra_card_pro_cloud/theme_settings"


@pytest.fixture
async def view(hass):
    assert await async_setup_component(hass, "http", {})
    hass.http.register_view(UltraCardThemeSettingsView())


async def test_light_round_trip_and_old_cards_keep_it(hass, view, hass_client) -> None:
    client = await hass_client()
    assert await (await client.get(URL)).json() == {"global_theme": "", "global_light": {}}

    resp = await client.post(
        URL,
        json={"global_theme": "liquid_glass", "global_light": {"opacity": 60, "blur": 99, "bogus": 1}},
    )
    assert resp.status == 200
    expected = {"global_theme": "liquid_glass", "global_light": {"opacity": 60, "blur": 40}}
    assert await (await client.get(URL)).json() == expected

    # A card from before global light sends only the theme: the light stays.
    assert (await client.post(URL, json={"global_theme": "glass"})).status == 200
    assert (await (await client.get(URL)).json())["global_light"] == {"opacity": 60, "blur": 40}

    # Reset to defaults sends an empty object.
    await client.post(URL, json={"global_theme": "glass", "global_light": {}})
    assert (await (await client.get(URL)).json())["global_light"] == {}


async def test_non_admin_cannot_change_light(
    hass, view, hass_client, hass_read_only_access_token
) -> None:
    client = await hass_client(hass_read_only_access_token)
    assert (await client.get(URL)).status == 200
    assert (await client.post(URL, json={"global_light": {"opacity": 20}})).status == 403
